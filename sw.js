self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { action } = e;
  const data = e.notification.data || {};

  if (action === 'complete') {
    e.waitUntil(
      self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(c => c.postMessage({ type: 'COMPLETE_TASK', taskId: data.taskId }));
      })
    );
  }

  if (action === 'snooze') {
    e.waitUntil(
      self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(c => c.postMessage({ type: 'SNOOZE_TASK', taskId: data.taskId, minutes: 60 }));
      })
    );
  }
});
