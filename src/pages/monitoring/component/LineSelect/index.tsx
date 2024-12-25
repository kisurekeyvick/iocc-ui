import React, { FC, useEffect, useState, useMemo, useRef } from 'react'
import { Button, Modal, Table, message, Drawer } from 'antd';
import { CheckCircleOutlined, CloseOutlined, CheckOutlined } from '@ant-design/icons'
import { ILineInfo, getPermissionLineList } from '@/pages/monitoring/component/LineSelect/lineConfig';
import IconFont from '@/components/icon-font';
import styles from './index.scss';
import classNames from 'classnames';


export interface IProps {
    onClose: Function
    onComplete: (lineInfo: ReturnType<typeof getPermissionLineList>[0]) => void
    show: boolean
    title: string
    selectedLineInfo: ILineInfo | null
}

const LineSelect: FC<IProps> = (props) => {
    const { title } = props;
    /** 选中的路线 */
    const [selectLineCode, setSelectLineCode] = useState<string>('');
    /** 路线集合 */
    const [lineList, setLineList] = useState<ReturnType<typeof getPermissionLineList>>(getPermissionLineList());

    /**
     * @function
     * @desc 取消选择路线
     */
    const handleCancel = () => {
        props.onClose()
    }

    /**
     * @function
     * @desc 完成选择路线
     */
    const handleComplete = () => {
        if (!selectLineCode) {
            message.warning('请选择路线');
            return;
        }

        const lineInfo = lineList.find(item => item.value === selectLineCode);
        props.onComplete(lineInfo!);
    }

    /**
     * @function
     * @desc 选择路线
     * @param lineItem 
     */
    const handleSelectLine = (lineItem: ReturnType<typeof getPermissionLineList>[0]) => {
        setSelectLineCode(lineItem.value);
    }

    useEffect(() => {
        const { selectedLineInfo } = props;
        if (selectedLineInfo) {
            const { lineCode } = selectedLineInfo!;
            setSelectLineCode(lineCode);
        }
    }, [props.selectedLineInfo])

    return (
        <Drawer 
            title={(
                <div className={styles.top}>
                    <span className={styles.title}>{ title }</span>
                    <div className={styles.btnBox}>
                        <Button onClick={() => handleComplete()} type="primary" shape="round" >完成选择</Button>
                        {/* <div className={styles.btnCcancel} onClick={() => handleCancel()}>
                            <IconFont type="icon-close"/>
                        </div> */}
                        {/* <div className={styles.btnComplete} onClick={() => handleComplete()}>
                            <IconFont type="icon-select-complete"/>
                        </div> */}
                    </div>
                </div>
            )}
            closeIcon={null}
            open={true}
            onClose={handleCancel}
            placement={'left'}
            width={'30%'}
            footer={null}
            // footer={(
            //     <div className={styles.footer}>
            //         <Button onClick={handleCancel}>
            //             取消
            //         </Button>
            //         <Button type="primary" onClick={handleComplete}>
            //             确定
            //         </Button>
            //     </div>
            // )}
            className={styles.lineSelectModal}
        >
            <div className={styles.lineCodeList}>
                {
                    lineList.map(item => (
                        <div 
                            key={item.value} 
                            className={classNames(styles.lineCodeListItem, {
                                [styles.lineCodeListItemSelect]: item.value === selectLineCode
                            })}
                            onClick={() => handleSelectLine(item)}
                        >
                            <img src={item.imgSrc} alt='line-pic' />
                            {/* <div className={styles.lineName}>{ Number(item.value) }号线</div> */}
                            <div className={styles.lineControl}>
                                {/* { item.value === selectLineCode && <CheckCircleOutlined /> } */}
                                { item.value === selectLineCode && <IconFont type="icon-line-location"/> }
                            </div>
                        </div>
                    ))
                }
            </div>
        </Drawer>
    )
}

export default LineSelect
