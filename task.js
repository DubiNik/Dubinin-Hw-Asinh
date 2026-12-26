const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function manageWindow() {
  const newWindow = window.open('', '', 'width=300,height=300');

  await delay(2000);
  newWindow.resizeTo(500, 500);

  await delay(2000);
  newWindow.moveTo(200, 200);

  await delay(2000);
  newWindow.close();
}

manageWindow();
