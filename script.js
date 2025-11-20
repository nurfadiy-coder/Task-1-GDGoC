const btnTambah = document.getElementById('btnTambah');
const btnKurang = document.getElementById('btnKurang');
const btnReset = document.getElementById('btnReset');
const label = document.getElementById('label');
const stepInput = document.getElementById('stepInput');

let count = 0;

const updateLabel = () => {
  label.textContent = count;

};
const getStepValue = () => {
  return parseInt(stepInput.value) || 1;
};

const tambahBtn = () => {
  count += getStepValue();
  updateLabel();
};

const kurangBtn = () => {
  count -= getStepValue();
  updateLabel();
};

const resetBtn = () => {
  count = 0;
  updateLabel();
};



//const tambahBtn = () => {
  //count++;
  //updateLabel();
//};

//const kurangBtn = () => {
  //count--;
  //updateLabel();
//};

//const resetBtn = () => {
  //count = 0;
  //updateLabel();
//};

