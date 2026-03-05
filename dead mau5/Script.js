function playSound(id) {
    const sound = document.getElementById(id);
    sound.currentTime = 0;
    sound.play();
}


document.addEventListener('keydown', function(event) {
    if (event.key === 'a') {
        playSound('Sound-A');
    } else if (event.key === 'b') {
        playSound('Sound-B');
    } else if (event.key === 'c') {
        playSound('Sound-C');
    } else if (event.key === 'd') {
        playSound('Sound-D');
    } else if (event.key === 'e') {
        playSound('Sound-E');
    } else if (event.key === 'f') {
        playSound('Sound-F');
    } else if (event.key === 'mouse-left') {
        playSound('Sound-G')
    }

})
