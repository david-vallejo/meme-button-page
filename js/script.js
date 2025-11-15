async function fetchMeme() {
  try {
    const response = await fetch('https://meme-api.com/gimme');
    const data = await response.json();
    document.getElementById('memeImage').src = data.url;
  } catch (error) {
    console.error('Error fetching meme:', error);
    alert('Sorry, an error occurred while fetching a meme.');
  }
}

document.getElementById('memeButton').addEventListener('click', fetchMeme);
