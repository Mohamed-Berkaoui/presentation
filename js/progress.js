// ==============================================
// PROGRESS INDICATOR
// ==============================================

// Update progress bar based on current slide
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const totalSlides = window.slidesData.length;
    const currentSlide = currentSlideIndex + 1;
    
    // Calculate progress percentage
    const progressPercentage = (currentSlide / totalSlides) * 100;
    
    // Update progress bar width
    progressFill.style.width = `${progressPercentage}%`;
}

// Optional: Add progress milestones
function getProgressMilestone() {
    const totalSlides = window.slidesData.length;
    const currentSlide = currentSlideIndex + 1;
    const progressPercentage = (currentSlide / totalSlides) * 100;
    
    if (progressPercentage < 25) {
        return 'Getting Started';
    } else if (progressPercentage < 50) {
        return 'Learning Core Concepts';
    } else if (progressPercentage < 75) {
        return 'Advanced Topics';
    } else if (progressPercentage < 100) {
        return 'Almost Done';
    } else {
        return 'Complete';
    }
}

// Optional: Show progress milestone (can be displayed in UI if needed)
function displayProgressMilestone() {
    const milestone = getProgressMilestone();
    console.log(`Progress: ${milestone}`);
    // You can add a UI element to display this if desired
}

// Export functions for use in navigation.js
window.updateProgress = updateProgress;
window.getProgressMilestone = getProgressMilestone;
