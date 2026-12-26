// 新余食单 · 全站脚本
// 1. 手机端导航：点击汉堡按钮展开 / 收起菜单
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? '关闭导航菜单' : '打开导航菜单');
  });

  // 点击菜单里的链接后，自动收起菜单
  nav.addEventListener('click', function (event) {
    if (event.target.tagName === 'A' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开导航菜单');
    }
  });
})();

// 2. 首页「分享你的新余味道」表单：前端校验
(function () {
  var form = document.getElementById('recommend-form');
  if (!form) {
    return;
  }

  var status = document.getElementById('form-status');
  var fields = form.querySelectorAll('input, select, textarea');

  // 给一个字段显示 / 清除错误提示
  function setError(field, message) {
    var errorBox = document.getElementById(field.id + '-error');
    if (errorBox) {
      errorBox.textContent = message;
    }
    field.classList.toggle('is-invalid', message !== '');
  }

  // 按字段分别校验，返回 true 表示通过
  function validateField(field) {
    var value = field.value.trim();
    var message = '';

    if (field.id === 'nickname') {
      if (value === '') {
        message = '请填写昵称';
      } else if (value.length < 2) {
        message = '昵称至少 2 个字';
      }
    } else if (field.id === 'phone') {
      // 选填；填了就必须是 11 位手机号
      if (value !== '' && !/^1[3-9]\d{9}$/.test(value)) {
        message = '手机号格式不对，请填 11 位数字';
      }
    } else if (field.id === 'meal-time') {
      if (value === '') {
        message = '请选择推荐时段';
      }
    } else if (field.id === 'dish') {
      if (value === '') {
        message = '请填写推荐菜名';
      }
    } else if (field.id === 'reason') {
      if (value === '') {
        message = '请填写推荐理由';
      } else if (value.length < 5) {
        message = '理由至少写 5 个字';
      }
    }

    setError(field, message);
    return message === '';
  }

  // 输入时即时校验，错误提示跟着消失
  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      validateField(field);
    });
    field.addEventListener('change', function () {
      validateField(field);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var firstInvalid = null;
    var invalidCount = 0;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        invalidCount += 1;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    if (invalidCount > 0) {
      status.textContent = '还有 ' + invalidCount + ' 项没填对，请检查标红的部分。';
      status.classList.remove('is-success');
      status.classList.add('is-error');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    status.textContent = '提交成功！谢谢你分享的新余味道。';
    status.classList.remove('is-error');
    status.classList.add('is-success');
    form.reset();
    fields.forEach(function (field) {
      setError(field, '');
    });
  });
})();
