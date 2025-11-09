document.getElementById('colorButton').addEventListener('click', function() {
    const colors = ['#f2f2f2', '#ffcccc', '#ccffcc', '#cce5ff', '#fff0b3'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
