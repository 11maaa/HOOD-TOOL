/* 页面访问守卫：未通过 index.html 登录校验则退回登录页 */
(function () {
  try {
    var user = sessionStorage.getItem('currentUser');
    if (!user) {
      location.replace('index.html');
    }
  } catch (e) {
    location.replace('index.html');
  }
})();
