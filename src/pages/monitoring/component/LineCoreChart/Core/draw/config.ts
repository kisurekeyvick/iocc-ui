import Line1Pic from '@/assets/img/collaborative/SHM_Line_1_icon.svg';
import Line5Pic from '@/assets/img/collaborative/SHM_Line_5_icon.svg';
import Line9Pic from '@/assets/img/collaborative/SHM_Line_9_icon.svg';
import Line10Pic from '@/assets/img/collaborative/SHM_Line_10_icon.svg';
import aaa from '../../../../../../assets'

import { G, Path, SVG,Timeline} from '@svgdotjs/svg.js';
import { getCoreChartLineList } from '@/pages/monitoring/component/LineSelect/lineConfig';

export const waitingDriverIconPath =
  'M225.4,254.7c-0.9,0.8-2.1,1.4-3.4,1.4s-2.5-0.5-3.5-1.4c-2.3,1.2-3.8,2.7-3.8,5.5h14.5\
C229.1,257.4,227.6,255.9,225.4,254.7z M221.9,254.9c2.3,0,4.1-1.9,4.1-4.2c0-2.3-1.8-4.2-4.1-4.2s-4.1,1.9-4.1,4.2\
C217.8,253.1,219.7,254.9,221.9,254.9z';

export const yardDriver198IconPath =
  'M1736.4,930.8c-0.9,0.8-2.1,1.4-3.4,1.4c-1.3,0-2.5-0.5-3.5-1.4c-2.3,1.2-3.8,2.7-3.8,5.5h14.5\
C1740.2,933.5,1738.7,932,1736.4,930.8z M1732.9,931c2.3,0,4.1-1.9,4.1-4.2c0-2.3-1.8-4.2-4.1-4.2c-2.3,0-4.1,1.9-4.1,4.2\
C1728.8,929.2,1730.8,931,1732.9,931z';

export const yardDriver199IconPath =
  'M20,617.1c-0.9,0.8-2.1,1.4-3.4,1.4s-2.5-0.5-3.5-1.4c-2.3,1.2-3.8,2.7-3.8,5.5h14.5\
C23.7,619.8,22.2,618.3,20,617.1z M15.5,617.3c2.3,0,4.1-1.9,4.1-4.2s-1.8-4.2-4.1-4.2s-4.1,1.9-4.1,4.2\
C12.4,615.5,14.3,617.3,15.5,617.3z';


/** y轴放大3倍对标值 */
export const yCoordinate = [
  { y: 215, value: -300, name: '第1根线' },
  { y: 309, value: -500, name: '第2根线' },
  { y: 484, value: -1000, name: '第3根线' },
  { y: 578, value: -1350, name: '第4根线' },
  { y: 754, value: -1900, name: '第5根线' },
  { y: 846, value: -2200, name: '第6根线' },
  { y: 917, value: -2400, name: '第7根线' },
  { y: 1050, value: -2900, name: '第8根线' },
  { y: 1350, value: -3200, name: '第9根线' },
];

export const getYCoordinate = (startPlatformY: number) => {
  for (const coordinate of yCoordinate) {
    const { y, value } = coordinate;
    if (startPlatformY < y) {
      return value;
    }
  }

  return 0;
};

/**
 * @function
 * @desc 构建列车顶部 惊叹号❗️
 * @returns 
 */
export const buildTrainTroubleIcon = () => {
  const exclamation_p2 = 'm16.16063,22.29985c-1.27435,0 -2.30652,1.03217 -2.30652,2.30652c0,1.27435 1.03217,2.30652 2.30652,2.30652c1.27435,0 2.30652,-1.03217 2.30652,-2.30652c0,-1.27435 -1.03217,-2.30652 -2.30652,-2.30652l0,0z';
  const exclamation_p3 = 'm16.16063,20.06673c-0.6366,0 -1.15326,-1.07661 -1.15326,-2.40584l-1.15326,-10.82629c0,-1.32923 1.03217,-2.40584 2.30652,-2.40584c1.27435,0 2.30652,1.07661 2.30652,2.40584l-1.15326,10.82629c0,1.32923 -0.51666,2.40584 -1.15326,2.40584l0,0z';
  const exclamation_g = SVG()
    .group()
    .add(SVG().circle().radius(16).fill('#FF2E00').center(16, 16))
    .add(SVG().path(exclamation_p2).fill('#FFFFFF'))
    .add(SVG().path(exclamation_p3).fill('#FFFFFF'))
    .scale(0.4)
    // .translate(-15, -45);

  return exclamation_g;
}

/**
 * @function
 * @desc 构建 行车预警 icon
 * @param param0 
 * @returns 
 */
export const buildEarlyWarnIcon = ({
  earlyWarnList,
  station
}: {
  earlyWarnList: any[],
  station: any
}): {
  speakerIcon: Path,
  contents: string[]
} | null => {
  const earlyWarnItem = earlyWarnList.filter((item: any) => item.stationName === station.platformName);
  if (earlyWarnItem.length === 0) {
    /** 不需要展示列车喇叭 */    
    return null
  } else {
    /** 开始构建列车喇叭 */
    const platformSpeakerColor = station.platformSpeakerColor||'#FF0000';
    const speakerIconPath = "M830.450526 853.759999q-11.722105 8.791579-27.351579 8.791579-19.536842 0-33.701053-14.164211t-14.164211-33.701053q0-21.490526 16.606316-36.143158 0.976842-0.976842 1.953684-1.465263t1.953684-1.465263l0.976842-0.976842q27.351579-18.56 50.795789-43.957895t41.027368-55.191579 27.351579-63.494737 9.768421-69.84421q0-73.263158-37.12-133.827368t-92.8-99.637895q-20.513684-14.652632-20.513684-39.073684 0-19.536842 14.164211-33.701053t33.701053-14.164211q16.606316 0 29.305263 10.745263 36.143158 25.397895 67.402105 59.098947t53.726316 73.263158 35.166316 84.496842 12.698947 92.8q0 48.842105-12.698947 93.776842t-35.654737 84.985263-54.214737 73.751579-68.378947 59.098947zM775.747368 415.157894q20.513684 28.328421 32.72421 57.145263t12.210526 69.84421q0 39.073684-12.698947 70.332632t-32.235789 56.656842q-7.814737 10.745263-16.606316 19.048421t-22.467368 8.303158q-17.583158 0-29.793684-12.698947t-12.210526-30.282105q0-7.814737 2.930526-15.629474l-0.976842 0q4.884211-10.745263 11.722105-20.513684t13.187368-20.025263 10.745263-23.444211 4.395789-31.747368q0-17.583158-4.395789-30.770526t-10.745263-23.932632-13.187368-20.513684-10.745263-20.513684q-2.930526-6.837895-2.930526-15.629474 0-17.583158 12.210526-30.282105t29.793684-12.698947q13.675789 0 22.467368 8.303158t16.606316 19.048421zM460.227368 995.402104q-49.818947-44.934737-105.498947-93.776842t-103.545263-89.869474q-55.68-46.888421-111.36-92.8-10.745263 0.976842-21.490526 0.976842-8.791579 0.976842-18.56 0.976842l-16.606316 0q-26.374737 0-42.981053-16.117895t-16.606316-38.585263l0-246.16421 0.976842 0-0.976842-0.976842q0-27.351579 17.094737-44.934737t42.492632-17.583158l55.68 0q89.869474-76.193684 163.132631-136.757895 31.258947-26.374737 61.541053-51.28421t54.703158-45.423158 41.027368-34.189474 20.513684-16.606316q29.305263-21.490526 47.376842-19.536842t28.328421 17.583158 14.164211 38.096842 3.907368 41.027368l0 788.311578 0 2.930526q0 18.56-6.837895 39.562105t-21.002105 33.212632-35.654737 10.256842-49.818947-28.328421z";
    const speakerIcon = SVG().path(speakerIconPath).fill(platformSpeakerColor)
          .cx(Number(station.cx)+12).cy(Number(station.cy)-3).scale(0.01);

    return {
      speakerIcon,
      contents: earlyWarnItem.map((item: any) => item.warnContent)
    };
  }
}

/**
 * @function
 * @desc 构建路线选择的icon
 * @param param0 
 */
export const buildLineSelectIcon = ({
  group, lineCode, rootCoordinate, onClick
}: {
  group: d3.Selection<SVGGElement, unknown, HTMLElement, any>,
  lineCode: string
  rootCoordinate: { x: number; y: number },
  onClick: any
}) => {
  const lineList = getCoreChartLineList();
  let lineItem = lineList.find(item => Number(item.value) === Number(lineCode));
  if (!lineItem) {
    /** 如果没有，则默认返回10号线 */
    lineItem = lineList.find(item => Number(item.value) === Number(10));
  }

  const { name, value, imgSrc } = lineItem!;
  
  /** 选择的路线icon底色 */
  group.append('rect')
      .attr('class', 'lineItemRect')
      .attr('fill', `rgba(255, 255, 255, 0.2)`)
      .attr('width', 60)
      .attr('height', 35)
      .attr('x', rootCoordinate.x)
      .attr('y', rootCoordinate.y)
      .attr('rx', 4)
      .style('cursor', 'pointer')

  const id = 'lineSelectIconImg';
  group.append('g').attr('id', id);

  const x = rootCoordinate.x + 5;
  const y = rootCoordinate.y + 5;

  fetch(imgSrc).then(async (response) => {
      /** 添加图片 */
      const svgBgGroup = SVG(`#${id}`);
      const svgText = await response.text();
      const loadedSvg = SVG().svg(svgText);
      loadedSvg.size(50);
      loadedSvg.addTo(svgBgGroup).attr('x', x).attr('y', y).on('click', onClick);
    });
}

/**
 * @function
 * @desc 构建路线选择弹窗
 * @param param0 
 */
export const buildLineModalGroup = ({
  group, rootCoordinate
}: {
  group: d3.Selection<SVGGElement, unknown, HTMLElement, any>,
  rootCoordinate: { x: number; y: number }
}) => {
  /** 绘制整体的菜单底色 */
  group.append('rect')
      .attr('fill', 'rgba(108, 108, 108, 0.8)')
      .attr('width', 150)
      .attr('height', 155)
      .attr('rx', 10)
      .attr('x', rootCoordinate.x)
      .attr('y', rootCoordinate.y);

  /** 配置菜单列表 */
  const lineList = getCoreChartLineList();
  lineList.forEach((lineItem, index) => {
    const { name, value, imgSrc } = lineItem;
    const x = rootCoordinate.x + 10;
    const y = rootCoordinate.y - 20 + (index + 1) * 34;
    const id = `lineItem${value}`;
    const lineItemGroup = group.append('g').attr('id', id);
    
    /** 绘制单个路线的菜单底色 */
    group.append('rect')
      .attr('class', 'lineItemRect')
      .attr('fill', `transparent`)
      .attr('width', 140)
      .attr('height', 33)
      .attr('x', rootCoordinate.x + 5)
      .attr('y', y - 4)
      .attr('rx', 4)
      .style('cursor', 'pointer')
      .on('mouseenter', (curNode) => {
        const nodeTarget = curNode.target;
        nodeTarget.setAttribute('fill', 'rgba(255, 255, 255, 0.2)');
      })
      .on('mouseleave', (curNode) => {
        const nodeTarget = curNode.target;
        nodeTarget.setAttribute('fill', 'transparent');
      });

    fetch(imgSrc).then(async (response) => {
      /** 添加图片 */
      const svgBgGroup = SVG(`#${id}`);
      const svgText = await response.text();
      const loadedSvg = SVG().svg(svgText);
      loadedSvg.size(50);
      loadedSvg.addTo(svgBgGroup).attr('x', x).attr('y', y);

      /** 添加文字 */
      lineItemGroup.append('text')
        .text(name)
        .attr('font-size', '14px')
        .attr('lineCode', value)
        .style('fill', '#b9b9b9')
        .attr('x', x + 60)
        .attr('y', y + 17)
    });
  });
}
