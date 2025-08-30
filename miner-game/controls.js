// Controls system with localStorage persistence
const defaultControls = {
  left: 'a',
  right: 'd',
  up: 'w',
  down: 's',
  mine: ' ',
  interact: 'e',
  pause: 'Escape'
};

let controls = JSON.parse(localStorage.getItem('controls')) || defaultControls;

function setControl(action, key) {
  controls[action] = key;
  localStorage.setItem('controls', JSON.stringify(controls));
}