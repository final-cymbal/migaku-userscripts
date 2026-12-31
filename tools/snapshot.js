// SPDX-License-Identifier: GPL-3.0-only
// One read-only snapshot on demand. A suspended tab may resume with a
// blocked IndexedDB request. Stop waiting and close any late connection.
function readSnapshot(session = {}) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('srs');
    let tx, ended = false;
    function finish(error, bytes) {
      if (ended) return;
      ended = true;
      clearTimeout(timer);
      session.cancel = null;
      if (error) {
        try { tx?.abort(); } catch { /* Already complete. */ }
        reject(new Error(error));
      } else resolve(bytes);
    }
    const timer = setTimeout(() => finish('timeout'), 12000);
    session.cancel = () => finish('cancelled');
    open.onupgradeneeded = () => open.transaction.abort();
    open.onblocked = open.onerror = () => finish('sync');
    open.onsuccess = () => {
      const db = open.result;
      try {
        if (ended) return;
        tx = db.transaction('data', 'readonly');
        const q = tx.objectStore('data').getAll(undefined, 1);
        tx.onabort = () => finish('sync');
        tx.oncomplete = () => {
          const data = q.result[0]?.data;
          const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : data;
          if (bytes instanceof Uint8Array && bytes.byteLength) finish(null, bytes);
          else finish('sync');
        };
      } catch { finish('sync'); }
      finally { db.close(); }
    };
  });
}
