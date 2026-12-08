function include(id, file) {
    fetch(file, { cache: 'no-cache' })
        .then(response => response.text())
        .then(html => {
            document.getElementById(id).innerHTML = html;
        });
}

const urlPath = window.location.pathname;

const hasPagesFolder = /pages\/[^/]+$/.test(urlPath);

if (hasPagesFolder) {
    include('pattern', '../components/pattern.html');
    include('header', '../components/header.html');
    include('footer', '../components/footer.html');
} else {
    include('pattern', './components/pattern.html');
    include('header', './components/header.html');
    include('footer', './components/footer.html');
}