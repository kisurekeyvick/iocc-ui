import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appStore } from '@/store/appStore';
import { RetweetOutlined, SettingOutlined, RedoOutlined } from '@ant-design/icons';
import { storageEnum } from '@/service/enum/storageEnum';
import IconFont from '@/components/icon-font';
import { Storage } from '@/utils/storage';
import { ctxActionEnum } from './config';
import styles from './index.scss';

type Props = {
    position: {
        x: number
        y: number
    }
    isOpen: boolean
    onClose: Function
    width?: number
    onEcho: Function
}

const FlexContentMenu: React.FC<Props> = (props) => {
    const navigate = useNavigate();
    const { isOpen, position, width = 120 } = props;

    const handleClick = (action: ctxActionEnum) => {
        props.onEcho(action);
        props.onClose();
    };

    const contextMenuStyle = useMemo(() => {
        if (isOpen) {
            const documentWidth = document.documentElement.clientWidth;
            const shouldLeftShow = position.x + width > documentWidth;
            const xPosition = shouldLeftShow ? (position.x - width) : position.x;

            return {
                'display': 'block',
                'left': `${xPosition}px`,
                'top': `${position.y}px`,
            }
        } else {
            return {
                'display': 'none',
            }
        }
    }, [isOpen, position])

    return (
        <div
            className={styles.contextMenu}
            style={contextMenuStyle}
        >
            <div className={styles.contextMenuList}>
                <div className={styles.menuItem} onClick={() => handleClick(ctxActionEnum.CHOOSELINE)}>
                    <IconFont type="icon-line-location"/>
                    <span className={styles.menuItemName}>路线选择</span>
                </div>
            </div>
        </div>
    )
}

export default FlexContentMenu
