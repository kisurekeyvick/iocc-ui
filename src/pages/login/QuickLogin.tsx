import { FC, useEffect, useRef, useState } from 'react';
import { loadUserInfo, loadUserLinePermission } from '@/pages/login/config';
import appStore from '@/store/appStore';
import lineStore from '@/store/lineStore';
import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import { getUrlQuery } from '@/utils/common';
import { useNavigate, useLocation } from 'react-router-dom';
import './QuickLogin.scss';

const QuickLogin: FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const redirectRef = useRef<string>('');

    /**
     * @function
     * @desc 快速登录
     * @returns 
     */
    const handleQuickLogin = (inWhiteList: boolean) => {
        Promise.all([
            loadUserLinePermission(inWhiteList),
            loadUserInfo(inWhiteList)
        ]).then(() => {
            if (redirectRef.current) {
                navigate(`/${redirectRef.current}`, { replace: true });
            } else {
                navigate(`/monitoring`, { replace: true });
            }
        }).catch((err) => {
            navigate(`/`, { replace: true });
        });
    }

    /**
     * @function
     * @desc 白名单登录
     * @param param0 
     */
    const handleWhiteListQuickLogin = ({
        inWhiteList
    }: {
        inWhiteList: boolean
    }) => {
        handleQuickLogin(inWhiteList);
        // if (inWhiteList) {
        //     /** 如果是白名单，则直接进入页面 */
        //     if (redirectRef.current) {
        //         navigate(`/${redirectRef.current}`, { replace: true });
        //     } else {
        //         navigate(`/monitoring`, { replace: true });
        //     }
        // } else {
        //     /** 不在白名单，则按照正常流程执行 */
        //     handleQuickLogin(inWhiteList);
        // }
    }

    useEffect(() => {
        const oldUrlToken = getUrlQuery('datamonitorToken');
        const newUrlToken = getUrlQuery('token');
        const urlToken = newUrlToken || oldUrlToken;
        const lineCode = getUrlQuery('lineCode');
        const redirect = getUrlQuery('redirect');
        const width = getUrlQuery('width');
        const height = getUrlQuery('height');
        const inWhiteList = getUrlQuery('inWhiteList');
        urlToken && appStore.setToken(urlToken, false);

        // if (width && height) {
        //     /** 更新页面尺寸 */
        //     appStore.updateChartSize({ 
        //         width: Number(width), 
        //         height: Number(height) 
        //     });
        // }

        if (lineCode) {
            appStore.updateAppLineCode(lineCode);
            lineStore.updateAppLineCode(lineCode);
        }

        if (inWhiteList === 'true') {
            console.log('app in whiteList');
            appStore.setInWhiteList(true);
        }
        
        redirectRef.current = redirect || '';

        handleWhiteListQuickLogin({
            inWhiteList: inWhiteList === 'true',
        });
    }, []);

    return (
        <div className='quickloginBox'>
            <div className='quickloginBox-content'>
                {/* <Spin spinning={loading} size={'large'} /> */}
                <div className='quickloginBox-tip' id="quickloginBox-tip">加载中，请稍后</div>
            </div>
        </div>
    )
}

export default QuickLogin
