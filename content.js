// YouTube Quality Max 1080p Extension - Simplified Version
// This script attempts to force YouTube videos to use maximum 1080p quality

// Centralized logging function
function logMessage(message, level = 'info') {
    console.log(`[YouTube Quality Extension] ${level.toUpperCase()}: ${message}`);
}

(function() {
    'use strict';

    logMessage('YouTube Quality Extension loaded');

    // Track if quality has been successfully set to avoid repeated attempts
    let qualitySet = false;

    // Simple approach - just wait for page to load and try to set quality
    function setMaxQuality(player) {
        // Skip if quality already set
        if (qualitySet) {
            return;
        }

        logMessage('Attempting to set quality for YouTube videos');

        try {
            if (typeof player.setPlaybackQualityRange === 'function') {
                player.setPlaybackQualityRange('hd1080', 'hd1080');
                logMessage('Successfully set quality to hd1080');
                qualitySet = true; // Mark quality as set
            } else {
                logMessage('Player does not support setPlaybackQuality', 'warn');
            }
        } catch (e) {
            logMessage(`Error setting quality: ${e.message}`, 'error');
        }

    }

    // Run when page loads
    if (document.readyState === 'loading') {
        logMessage('Waiting for DOMContentLoaded');
        document.addEventListener('DOMContentLoaded', setMaxQuality);
    } else {
        logMessage('DOM already loaded, running immediately');
        setMaxQuality();
    }

    // Try to detect YouTube player after a delay as well
    setTimeout(setMaxQuality, 3000);

    // Try to detect player changes with MutationObserver
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                const player = document.querySelector('#movie_player') || document.querySelector('.html5-video-player');
                if (player) {
                    logMessage('YouTube player found, attempting to set quality');
                    setMaxQuality(player);
                } else {
                    logMessage('YouTube player not found, will try again in 2 seconds');
                    setTimeout(setMaxQuality, 2000);
                }
            }
        });
    });

    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();