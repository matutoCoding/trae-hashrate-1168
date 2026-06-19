export default defineAppConfig({
  pages: [
    'pages/dashboard/index',
    'pages/queue/index',
    'pages/herbs/index',
    'pages/mine/index',
    'pages/prescription-detail/index',
    'pages/batch-detail/index',
    'pages/outbound-records/index',
    'pages/delivery-notice/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#2D8B56',
    navigationBarTitleText: '中药代煎配送系统',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F7F5F0'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#2D8B56',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/dashboard/index',
        text: '首页'
      },
      {
        pagePath: 'pages/queue/index',
        text: '叫号'
      },
      {
        pagePath: 'pages/herbs/index',
        text: '药材'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
