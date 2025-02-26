import LineCoreChart from '@/pages/monitoring/component/LineCoreChart';
import LineATS from '@/pages/monitoring/component/LineATS';
import { useEffect, useState, useRef, useMemo } from 'react';
import { Modal, message } from 'antd';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { useNavigate, history, useLocation } from 'umi';
import { cloneDeep, debounce } from 'lodash';
import { Storage } from '@/utils/storage';
import { storageEnum } from '@/service/enum/storageEnum';
import IconFont from '@/components/icon-font';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import appStore from '@/store/appStore';
import lineStore from '@/store/lineStore';
import LineSelect from '@/pages/monitoring/component/LineSelect';
import { getCoreChartLineList } from '@/pages/monitoring/component/LineSelect/lineConfig';
import LineSetting from '@/pages/monitoring/component/LineSetting';
import FlexContentMenu from '@/components/flex-contextmenu';
import { ctxActionEnum } from '@/components/flex-contextmenu/config';
import type { ITrainColorList } from '@/pages/monitoring/component/LineSetting/config';
import { getDefaultLineInfo, storeSelectedLine } from '@/pages/monitoring/component/LineSelect/lineConfig';
import type { ILineInfo } from '@/pages/monitoring/component/LineSelect/lineConfig';
import type { IProps as LineSelectProps } from '@/pages/monitoring/component/LineSelect';
import { lineActionEnum } from '@/service/enum/lineActionEnum';
import {
    loadAtsStatus,
    loadyardDriverStatus,
    loadWaitingDriverStatus,
    loadVehicleStatus,
    loadStationStatus,
    loadStationRouteRelation,
    loadLineBasicData,
    loadTaskEarlyWarning,
    loadLineSetting
} from './hook';
import './index.scss';
import styles from './index.scss';
import classNames from 'classnames';

const { confirm } = Modal;

interface Props {
    [key: string]: any
}

const Monitoring: React.FC<Props> = (props) => {
    const navigate = useNavigate();
    const [showATS, setShowATS] = useState<boolean>(true);
    /** 当前路线信息 */
    const [lineInfo, setLineInfo] = useState<ILineInfo>(getDefaultLineInfo());
    /** 定时器 */
    const intervalRef = useRef<{
        timeInterval: NodeJS.Timer | null
        loadAtsStatus: NodeJS.Timer | null;
        loadyardDriverStatus: NodeJS.Timer | null;
        loadWaitingDriverStatus: NodeJS.Timer | null;
        loadVehicleStatus: NodeJS.Timer | null;
        loadStationStatus: NodeJS.Timer | null;
        loadTaskEarlyWarning: NodeJS.Timer | null;
    }>({
        timeInterval: null,
        loadAtsStatus: null,
        loadyardDriverStatus: null,
        loadWaitingDriverStatus: null,
        loadVehicleStatus: null,
        loadStationStatus: null,
        loadTaskEarlyWarning: null,
    });
    /** 【弹窗信息】线路选择 */
    const [lineSelectProps, setLineSelectProps] = useState<{
        show: boolean;
        selectedLineInfo: ILineInfo | null;
        title: string;
        [key: string]: any;
    }>({
        show: false,
        selectedLineInfo: null,
        title: '线路选择',
    });
    /** 【弹窗信息】设置 */
    const [lineSettingProps, setLineSettingProps] = useState<{
        show: boolean;
    }>({
        show: false
    });
    /** 鼠标右键 */
    const [contentMenuProps, setContentMenuProps] = useState<{
        position: { x: number; y: number }
        isOpen: boolean
    }>({
        position: { x: 0, y: 0 },
        isOpen: false
    });

    /**
     * @function
     * @desc 展示路线设置
     */
    const handleShowLineSetting = () => {
        setLineSettingProps({ show: true });
    }

    /**
     * @function
     * @desc 关闭路线设置
     */
    const handleCloseLineSetting = () => {
        setLineSettingProps({ show: false });
    }

    /**
     * @function
     * @desc 完成路线设置
     */
    const handleCompleteLineSetting = (trainColorList: ITrainColorList) => {
        handleCloseLineSetting();
        lineStore.launchLineAction({
            action: lineActionEnum.TRAINCOLORCHANGE,
            payload: cloneDeep(trainColorList)
        });
    }

    /**
     * @function
     * @desc 关闭线路选择
     */
    const handleCloseLineSelect = () => {
        setLineSelectProps({
            ...lineSelectProps,
            show: false,
        });
    };

    /**
     * @function
     * @desc 完成路线选择
     * @param nextLineInfo 
     */
    const handleCompleteLineSelect: LineSelectProps['onComplete'] = (nextLineInfo) => {
        handleCloseLineSelect();
        const { imgSrc, value, linkUrl } = nextLineInfo;
        /** 重复选择路线，不会重新加载数据 */
        if (lineInfo.lineCode !== value) {
            /** 缓存选择的路线 */
            console.log(value, '------------------》value;/weather/7d');
            storeSelectedLine(value);

            /** 重新渲染路线图 */
            lineStore.launchLineAction({
                payload: { lineCode: value },
                action: lineActionEnum.LINECODECHANGE,
            });

            /** 更新选中的路线信息 */
            setLineInfo({
                imgSrc,
                lineCode: value,
                updateTime: Date.now(),
            });

            /** 初始化，不展示路线图 */
            lineStore.setShowLineChart(false);

            /** 
             * @desc 因为定时器延后执行，所有有些方法必须在最开始执行一遍
             */
            loadFirstRenderData();

            /** 加载定时数据 */
            loadIntervalData();
        }
    }

    useEffect(() => {
        if (lineStore.svgLaunchLineCode) {
            const nextLineInfo = getCoreChartLineList().find(item => Number(item.value) === Number(lineStore.svgLaunchLineCode))!;
            handleCompleteLineSelect(nextLineInfo);
        }
    }, [lineStore.svgLaunchLineCode])

    /**
     * @function
     * @desc 页面size发生变化
     */
    const runDeounceResize = debounce(() => {
        /** 【更新全局】记录页面resize的改变时间 */
        appStore.updateResizeChange();
    }, 150)
    
    const listenResize = () => {
        runDeounceResize();
    }

    /**
     * @function
     * @desc 定时器中初次加载的数据
     */
    const loadFirstRenderData = async () => {
        /** 加载站台、路线关系数据 */
        loadStationRouteRelation();
        /** 加载 ats状态数据 */
        loadAtsStatus();
        /** 加载 车站执勤数据 */
        loadyardDriverStatus();
        /** 加载 待出发司机 */
        loadWaitingDriverStatus();
        /** 加载 司机的数据 */
        loadVehicleStatus();  
        /** 加载 车站的数据 */  
        loadStationStatus();
        /** 加载路线数据 */
        loadLineBasicData();
        /** 加载列车警告 */
        loadTaskEarlyWarning();
        /** 加载路线图设置的数据 */
        // loadLineSetting();
    }

    /**
     * @function
     * @desc 加载定时数据
     */
    const loadIntervalData = () => {
        /** 一次性全部清除定时器 */
        clearInterval(intervalRef.current!.loadAtsStatus!);
        clearInterval(intervalRef.current!.loadyardDriverStatus!);
        clearInterval(intervalRef.current!.loadWaitingDriverStatus!);
        clearInterval(intervalRef.current!.loadVehicleStatus!);
        clearInterval(intervalRef.current!.loadStationStatus!);
        clearInterval(intervalRef.current!.loadTaskEarlyWarning!);

        const time = 1000 * 3;
        const boardTime = 1000 * 5;

        intervalRef.current.loadAtsStatus = setInterval(() => { loadAtsStatus() }, time);
        intervalRef.current.loadyardDriverStatus = setInterval(() => { loadyardDriverStatus() }, time);
        intervalRef.current.loadWaitingDriverStatus = setInterval(() => { loadWaitingDriverStatus() }, time);
        intervalRef.current.loadVehicleStatus = setInterval(() => { loadVehicleStatus() }, time);
        intervalRef.current.loadStationStatus = setInterval(() => { loadStationStatus() }, time);
        intervalRef.current.loadTaskEarlyWarning = setInterval(() => { loadTaskEarlyWarning() }, boardTime);
    }

    /**
     * @function
     * @desc 初始化列车头上半部分展示类型
     */
    const initTrainHalfCircleTopType = () => {
        const trainType = Storage.get(storageEnum.LINETRAINNUMSHOW);
        if (!trainType) {
            /** 默认展示 车号 */
            Storage.set(storageEnum.LINETRAINNUMSHOW, 'train_num_act');
        }
    };

    /**
     * @function
     * @desc 初始化页面
     */
    const initPageInfo = async () => {
        /** 初始化车头展示信息 */
        initTrainHalfCircleTopType();

        /** 初始化，不展示路线图 */
        lineStore.setShowLineChart(false);

        /** 
         * @desc 因为定时器延后执行，所有有些方法必须在最开始执行一遍
         */
        loadFirstRenderData();

        /** 加载定时数据 */
        loadIntervalData();
    }

    /**
     * @function
     * @desc 退出登录
     */
    const handleExit = () => {
        confirm({
            title: '提示',
            icon: <ExclamationCircleFilled />,
            content: '是否确认退出登录？',
            cancelText: '取消',
            okText: '确认',
            onOk() {
                appStore.appLogOut();
                navigate({ pathname: '/' }, { replace: true });
            },
            onCancel() {
            },
        });
    }

    /**
     * @function
     * @desc 鼠标右击
     * @param e 
     */
    // const listenCtxMenuEvent = (e: any) => {
    //     e.preventDefault();
    //     setContentMenuProps({
    //         position: { x: e.clientX, y: e.clientY },
    //         isOpen: true
    //     });
    // }

    /**
     * @function
     * @desc 编辑菜单
     */
    // const handleCloseCtxMenu = () => {
    //     contentMenuProps.isOpen && setContentMenuProps({
    //         ...contentMenuProps,
    //         isOpen: false
    //     });
    // }

    /**
     * @function
     * @desc 响应右击菜单中的按钮
     * @param action 
     */
    // const handleEchoCtxMenu = (action: ctxActionEnum) => {
    //     if (action === ctxActionEnum.CHOOSELINE) {
    //         /** 点击展示线路选择 */
    //         setLineSelectProps({
    //             ...lineSelectProps,
    //             show: true,
    //             selectedLineInfo: { ...lineInfo },
    //         });
    //     }
    // }

    useEffect(() => {
        /** 执行初始化页面的配置数据 */
        initPageInfo();

        window.addEventListener('resize', listenResize);
        // window.addEventListener('contextmenu', listenCtxMenuEvent);

        setTimeout(() => {
            lineStore.refreshLineChart();
        }, 1000 * 2)

        return () => {
            clearInterval(intervalRef.current!.loadAtsStatus!);
            clearInterval(intervalRef.current!.loadyardDriverStatus!);
            clearInterval(intervalRef.current!.loadWaitingDriverStatus!);
            clearInterval(intervalRef.current!.loadVehicleStatus!);
            clearInterval(intervalRef.current!.loadStationStatus!);
            window.removeEventListener('resize', listenResize);
            // window.removeEventListener('contextmenu', listenCtxMenuEvent);
        };
    }, [])

    // const { width, height } = useMemo(() => {
    //     const { width, height } = appStore.chartSize;
    //     return { width, height }
    // }, [appStore.chartSize])

    return (
        <div className={styles.Monitoring}
            // style={{ width: `${width}px`, height: `${height}px` }}
            // onClick={() => handleCloseCtxMenu()}
        >
            {/* {lineSelectProps.show && (
                <LineSelect
                    {...lineSelectProps}
                    onClose={() => handleCloseLineSelect()}
                    onComplete={(res) => handleCompleteLineSelect(res)}
                />
            )} */}

            { lineSettingProps.show && (
                <LineSetting 
                    onCancel={() => handleCloseLineSetting()}
                    onComplete={(res: any) => handleCompleteLineSetting(res)}
                />
            ) } 

            {/* 后面需要恢复 */}
            {/* { lineStore.showLineChart.visible && (
                <LineCoreChart />
            ) } */}
            <LineCoreChart />

            {/* <FlexContentMenu 
                isOpen={contentMenuProps.isOpen}
                position={contentMenuProps.position}
                onClose={() => handleCloseCtxMenu()}
                onEcho={(e: ctxActionEnum) => handleEchoCtxMenu(e)}
            /> */}

            { showATS && (<LineATS 
                onLineSetting={() => handleShowLineSetting()}
            />) }
        </div>
    )
}

export default observer(Monitoring)