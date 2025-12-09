/**
 * Класс Yandex
 * Используется для управления облаком.
 * Имеет свойство HOST
 * */
class Yandex {
  static HOST = 'https://cloud-api.yandex.net/v1/disk';

  /**
   * Метод формирования и сохранения токена для Yandex API
   */
  static getToken() {
    let token = localStorage.getItem('token');
    if (!token) {
      token = prompt('Введите токен вашего Яндекс Диска:');
      if (token) {
        localStorage.setItem('token', token);
      } else {
        
        return null;
      }
    }
    return token;
  }

  /**
   * Метод загрузки файла в облако
   */
  static uploadFile(path, url, callback) {
    const token = Yandex.getToken();
    if (!token) {
      callback(new Error('Токен не предоставлен'));
      return;
    }

    createRequest({
      method: 'POST',
      url: `${Yandex.HOST}/resources/upload`,
      headers: {
        Authorization: `OAuth ${token}`
      },
      data: {
        path: path,
        url: url
      },
      callback: (err, response) => {
        
        if (err) {
          callback(err);
        } else {
          callback(null);
        }
      }
    });
}

/**
 * Метод удаления файла из облака
 */
  static removeFile(path, callback) {
    const token = Yandex.getToken();
    if (!token) {
      callback(new Error('Токен не предоставлен'));
      return;
    }
    createRequest({
      method: 'DELETE',
      url: `${Yandex.HOST}/resources`,
      headers: {
        Authorization: `OAuth ${token}`
      },
      data: { path },
      callback: (err, response) => {
        if (err) {
          callback(err);
        } else {
          callback(null);
        }
      }
    });
  }
  
  /**
   * Метод создания специальной папки на Яндекс Диске для зыкрузки фото
   */
  static putFolder(callback) {
    const token = Yandex.getToken();
    if (!token) {
      callback(new Error('Токен не предоставлен'));
      return;
    }

    createRequest({
      method: 'PUT',
      url: `${Yandex.HOST}/resources`,
      headers: {
        Authorization: `OAuth ${token}`
      },
      data: {
        path: "VK_Photos"
      },
      callback: (err) => {
      
      if (err && err.message?.includes('409')) {
        
        callback(null);
      } else {
        callback(err);
      }
    }
    });
  }

/**
 * Метод получения всех загруженных файлов в облаке
 */
  static getUploadedFiles(callback) {
    const token = Yandex.getToken();
    if (!token) {
      callback(new Error('Токен не предоставлен'));
      return;
    }

    createRequest({
      method: 'GET',
      url: `${Yandex.HOST}/resources`,
      headers: {
        Authorization: `OAuth ${token}`
      },
      data: {
        path: 'VK_Photos'
      },
      callback: (err, response) => {
        if (err) {
          if (err.message?.includes('404')) {
            
            callback(null, { items: [] });
          } else {
            callback(err, null);
          }
        } else {
          // файлы лежат в _embedded.items
          const items = response._embedded?.items || [];
          callback(null, { items }); 
        }
      }
    });
  }

/**
 * Метод скачивания файлов
 */
  static downloadFileByUrl(url) {
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
}
