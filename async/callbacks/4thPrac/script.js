// Requirements:
// 1. Print "Downloading file...".
// 2. Wait 3 seconds.
// 3. Execute the callback.
// 4. Print "Download completed!".

const downloadFile = (callback) => {
    console.log("Downloading file...");

    setTimeout(() => {
        callback()
    }, 3000);

    console.log("Finish...");
}

const message = () => {
    let h1 = document.createElement("h1");
    h1.innerText = "Download completed!.";
    document.body.append(h1);
}

downloadFile(message)