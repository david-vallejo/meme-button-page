async function fetchMeme() {
  const button = document.getElementById('memeButton');
  const buttonText = document.getElementById('buttonText');
  const buttonSpinner = document.getElementById('buttonSpinner');
  const memeImage = document.getElementById('memeImage');
  const memePlaceholder = document.getElementById('memePlaceholder');

  try {
    // Show loading state
    button.classList.add('loading');
    buttonText.textContent = 'Loading...';
    buttonSpinner.classList.remove('d-none');
    memeImage.classList.add('d-none');
    // Keep placeholder visible during loading
    memePlaceholder.classList.remove('d-none');

    const response = await fetch('https://meme-api.com/gimme');
    const data = await response.json();
    
    // Set image source
    memeImage.src = data.url;
    memeImage.alt = data.title || '';
    
    // Show image when loaded - replace placeholder
    memeImage.onload = () => {
      // Hide placeholder first
      memePlaceholder.classList.add('d-none');
      // Then show image (centered)
      memeImage.classList.remove('d-none');
    };

    // Handle image load errors
    memeImage.onerror = () => {
      memePlaceholder.classList.remove('d-none');
      memeImage.classList.add('d-none');
    };

  } catch (error) {
    console.error('Error fetching meme:', error);
    
    // Show error message using Bootstrap alert styling
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
      <i class="bi bi-exclamation-triangle-fill me-2"></i>
      <strong>Oops!</strong> Failed to fetch a meme. Please try again.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const container = document.querySelector('.meme-container');
    container.parentNode.insertBefore(alertDiv, container.nextSibling);
    
    // Auto-remove alert after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  } finally {
    // Reset button state
    button.classList.remove('loading');
    buttonText.textContent = 'Get Meme!';
    buttonSpinner.classList.add('d-none');
  }
}

document.getElementById('memeButton').addEventListener('click', fetchMeme);
