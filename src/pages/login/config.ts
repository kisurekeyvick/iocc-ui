import { api } from '@/api';
import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';

export const particlesOptions: any = {
    background: {
      color: {
        value: "#2f3447" ,
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: false,
          mode: "push",
        },
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 1,
        },
        repulse: {
          distance: 80,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: "#ffffff",
      },
      links: {
        color: "#ffffff",
        distance: 200,
        enable: true,
        opacity: 0.1,
        width: 2,
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: false,
        speed: 0.4,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 35,
      },
      opacity: {
        value: 0.2,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 5 },
      },
    },
    detectRetina: true,
};

/**
   * @function
   * @desc 加载用户信息
   */
export const loadUserInfo = (inWhiteList: boolean) => {
  if (inWhiteList) {
    const defaultUserInfo = {
      name: "管理员",
      roles: ['admin'],
      user: {"id":null,"lineCode":"all","deleteFlag":0,"searchValue":null,"createBy":"admin","createTime":"2018-03-16 11:33:00","updateBy":null,"updateTime":null,"remark":"管理员","ids":null,"params":{},"userId":1,"deptId":100,"userName":"shuzihua","nickName":"管理员","userSort":1,"driverId":null,"email":"shmetro1@qq.com","phoneNumber":"18302175150","sex":"0","avatar":"http://47.100.98.124:9300/statics/2022/02/21/6b41ff34-f0dc-40f4-add9-0152cf74101f.jpeg","password":null,"salt":null,"status":"0","delFlag":"0","loginIp":"10.61.1.203","loginDeviceId":"WEB","loginDate":"2025-02-10T15:55:43.000+08:00","dept":{"id":null,"lineCode":null,"deleteFlag":0,"searchValue":null,"createBy":null,"createTime":null,"updateBy":null,"updateTime":null,"remark":null,"ids":null,"params":{},"deptId":100,"parentId":0,"ancestors":null,"deptName":"上海申通地铁集团有限公司","orderNum":"1","leader":"","phone":null,"email":null,"status":"0","type":null,"delFlag":null,"parentName":null,"lineCodes":null,"workingClass":null,"children":[]},"roles":[{"id":null,"lineCode":null,"deleteFlag":0,"searchValue":null,"createBy":null,"createTime":null,"updateBy":null,"updateTime":null,"remark":null,"ids":null,"params":{},"roleId":1,"roleName":"超级管理员","roleKey":"admin","roleSort":"1","dataScope":"1","menuCheckStrictly":false,"deptCheckStrictly":false,"status":"0","roleType":null,"delFlag":null,"flag":false,"menuIds":null,"deptIds":null,"admin":true}],"posts":[{"id":null,"lineCode":null,"deleteFlag":0,"searchValue":null,"createBy":null,"createTime":null,"updateBy":null,"updateTime":null,"remark":null,"ids":null,"params":{},"postId":2,"postCode":"pm","postName":"项目经理","postSort":"2","status":"0","flag":false}],"roleIdString":null,"roleIds":[1],"postIdString":null,"postIds":[2],"lineCodeImport":null,"lineCodes":null,"lastLoginLineCode":"all","lineCodeArray":["all"],"homeAddress":"龙阳路2520号","birthday":"2018-08-16","managementLevel":null,"entryDate":null,"skillLevel":null,"starRating":null,"accumulatedSafetyMiles":0,"openid":null,"startRow":null,"pageSize":null,"admin":true}
    };
    Storage.set(storageEnum.USERINFO, defaultUserInfo);
    return Promise.resolve(defaultUserInfo);
  } else {
    return new Promise((resolve, reject) => {
      api.getUserInfo().then(res => {
          if (res.code === 200) {
              const { roles, user } = res;
              const result = {
                roles, user,
                name: user?.nickName || ''
              };
              Storage.set(storageEnum.USERINFO, result);
              resolve(result);
          } else {
            reject('error')
          }
      }).catch((err) => {
        reject(err);
      });
    });
  }
}

/**
 * @function
 * @desc 加载用户拥有的路线
 */
export const loadUserLinePermission = (inWhiteList: boolean) => {
  if (inWhiteList) {
    const defaultLineList = ['01', '05', '09', '10']
    Storage.set(storageEnum.PERMISSIONLINELIST, defaultLineList);
    return Promise.resolve(defaultLineList);
  } else {
    return new Promise((resolve, reject) => {
      api.userLinePermission().then(res => {
          if (res.code === 200) {
              const { rows } = res;
              const lineList: string[] = rows.map((item: any) => item.lineCode);
              /** 本地缓存权限内可以看的路线 */
              Storage.set(storageEnum.PERMISSIONLINELIST, lineList);
              resolve('');
          } else {
            reject('error')
          }
      }).catch((err) => {
          reject(err);
      });
    });
  }
}