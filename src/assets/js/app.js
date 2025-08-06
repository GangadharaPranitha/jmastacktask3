// Feather icons are used on some pages
// Replace() replaces [data-feather] elements with icons
import featherIcons from "feather-icons"
featherIcons.replace()

// Mazer internal JS. Include this in your project to get
// the sidebar running.
import "./mazer" 

// --- Custom Data-Binding for Dashboard Stats ---

// This function will run as soon as the document is ready
// --- Custom Data-Binding for Dashboard Stats (Using Fetch API) ---

// This function will run as soon as the document is ready
// --- Custom Data-Binding for Dashboard Stats (Using Correct Relative Path) ---

// --- Custom Data-Binding for Dashboard Stats (Using Vite's Public Directory) ---

// --- Custom Data-Binding for Dashboard Stats (Using Vite's Public Directory) ---
// --- Custom Data-Binding for Dashboard Stats (Using a Relative Path) ---

document.addEventListener('DOMContentLoaded', function() {
  
  async function loadDashboardStats() {
    try {
      // THE FIX: Use a relative path from this JS file to the JSON file.
      // This path goes up two directories from app.js (to src/) and then down into static/data.
      const response = await fetch('../../static/data/dashboard-stats.json');

      // If the response is not ok (e.g., 404 Not Found), throw an error.
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      
      // Wait for the response to be converted into JSON format.
      const data = await response.json();

      // Find all the HTML elements we want to update.
      const profileVisitsElement = document.getElementById('profile-visits-count');
      const followersElement = document.getElementById('followers-count');
      const followingElement = document.getElementById('following-count');
      const savedPostElement = document.getElementById('saved-post-count');

      // Update the stats with the data from our JSON file.
      if (profileVisitsElement) profileVisitsElement.textContent = data.profile_visits;
      if (followersElement) followersElement.textContent = data.followers;
      if (followingElement) followingElement.textContent = data.following;
      if (savedPostElement) savedPostElement.textContent = data.saved_posts;

    } catch (error) {
      // If anything goes wrong, we log an error to the console.
      console.error('There was a problem fetching the dashboard stats:', error);
    }
  }

  // Call our function to start the process.
  loadDashboardStats();
});
