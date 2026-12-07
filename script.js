// 1. Kubernetes 3-Pod Round-Robin Traffic Simulator
const pods = [
    document.getElementById('pod-1'),
    document.getElementById('pod-2'),
    document.getElementById('pod-3')
];
const totalRequestsEl = document.getElementById('totalRequests');
const sendTrafficBtn = document.getElementById('sendTrafficBtn');
const resetSimBtn = document.getElementById('resetSimBtn');

let totalRequests = 0;
let currentPodIndex = 0;
const podCounts = [0, 0, 0];

sendTrafficBtn.addEventListener('click', () => {
    totalRequests++;
    podCounts[currentPodIndex]++;

    totalRequestsEl.textContent = totalRequests;

    pods.forEach((pod, idx) => {
        pod.classList.remove('active-hit');
        pod.querySelector('.req-count').textContent = podCounts[idx];
    });

    pods[currentPodIndex].classList.add('active-hit');
    currentPodIndex = (currentPodIndex + 1) % pods.length;
});

resetSimBtn.addEventListener('click', () => {
    totalRequests = 0;
    currentPodIndex = 0;
    totalRequestsEl.textContent = 0;

    pods.forEach((pod, idx) => {
        podCounts[idx] = 0;
        pod.classList.remove('active-hit');
        pod.querySelector('.req-count').textContent = 0;
    });
});

// 2. Code Preview Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const codeBlocks = document.querySelectorAll('.code-block');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        codeBlocks.forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
    });
});
