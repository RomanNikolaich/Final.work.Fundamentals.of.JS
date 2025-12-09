/**
 * Основная функция для совершения запросов по Yandex API.
 * */
const createRequest = (options = {}) => {
  const {
    method = 'GET',
    url = '',
    headers = {},
    data = {},
    callback = () => {}
  } = options;

  const queryParams = new URLSearchParams(data).toString();
  const fullUrl = queryParams ? `${url}?${queryParams}` : url;

  const xhr = new XMLHttpRequest();
  xhr.responseType = 'json';

  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      callback(null, xhr.response);
    } else {
      callback(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`), null);
    }
  };

  xhr.onerror = () => {
    callback(new Error('Network error'), null);
  };

  xhr.onabort = () => {
    callback(new Error('Request was aborted'), null);
  };

  try {
    xhr.open(method, fullUrl);
    for (const [name, value] of Object.entries(headers)) {
      xhr.setRequestHeader(name, value);
    }
    xhr.send();
  } catch (err) {
    callback(err, null);
  }
};