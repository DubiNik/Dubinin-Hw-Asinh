const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const runWithCallback = (onFinish) => {
  const popup = window.open('', '', 'width=300,height=300');

  setTimeout(() => {
    popup.resizeTo(500, 500);

    setTimeout(() => {
      popup.moveTo(200, 200);

      setTimeout(() => {
        popup.close();
        if (typeof onFinish === 'function') {
          onFinish();
        }
      }, 2000);
    }, 2000);
  }, 2000);
};

const runWithPromise = () => {
  const popup = window.open('', '', 'width=300,height=300');

  return wait(2000)
    .then(() => {
      popup.resizeTo(500, 500);
      return wait(2000);
    })
    .then(() => {
      popup.moveTo(200, 200);
      return wait(2000);
    })
    .then(() => {
      popup.close();
    });
};

const runWithAsync = async () => {
  const popup = window.open('', '', 'width=300,height=300');

  await wait(2000);
  popup.resizeTo(500, 500);

  await wait(2000);
  popup.moveTo(200, 200);

  await wait(2000);
  popup.close();
};

runWithCallback(() => {
  wait(2000)
    .then(() => runWithPromise())
    .then(() => wait(2000))
    .then(() => runWithAsync());
});
