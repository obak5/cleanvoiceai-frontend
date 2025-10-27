document.getElementById('uploadBtn').addEventListener('click', async () => {
  const fileInput = document.getElementById('audioInput');
  const status = document.getElementById('status');
  const downloadLink = document.getElementById('downloadLink');

  if (!fileInput.files.length) {
    alert('Please select a file first!');
    return;
  }

  const file = fileInput.files[0];
  const formData = new FormData();
  formData.append('audio', file);

  status.textContent = '⏳ Processing... please wait';
  downloadLink.style.display = 'none';

  try {
    // Change the IP if you’re testing on a real phone on the same Wi-Fi
    const response = await fetch('http://localhost:5000/remove-music', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) throw new Error('Processing failed');

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    downloadLink.href = url;
    downloadLink.style.display = 'inline-block';
    status.textContent = '✅ Done! Tap below to download:';
  } catch (error) {
    console.error(error);
    status.textContent = '❌ Error during processing. Try a smaller file.';
  }
});
