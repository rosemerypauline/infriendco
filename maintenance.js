// Infriendco maintenance switch.
// To show the maintenance page on every page of the site: change false to true below, then commit.
// To bring the site back: change it back to false, then commit.
var INFRIENDCO_MAINTENANCE = false;

if (INFRIENDCO_MAINTENANCE && !/maintenance\.html$/.test(window.location.pathname)) {
  window.location.replace('maintenance.html');
}
