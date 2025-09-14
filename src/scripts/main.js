'use strict';

const menuTrigger = document.querySelector('.icon--menu');
const menuClose = document.querySelector('.overlay .closebtn');

menuTrigger.addEventListener('click', () => {
  document.querySelector('.overlay').style.width = '100%';
});

menuClose.addEventListener('click', () => {
  document.querySelector('.overlay').style.width = '0';
});
