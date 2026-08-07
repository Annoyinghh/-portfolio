const fs = require('fs');
const http = require('http');
const express = require('express');

const app = express();
app.use(express.static('d:/Project/portfolio/public'));

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1200px;
          height: 750px;
          background: #060708;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: system-ui, -apple-system, sans-serif;
          overflow: hidden;
        }
        .showcase-stage {
          width: 1160px;
          height: 700px;
          background: radial-gradient(circle at 50% 50%, #0d1527 0%, #060708 80%);
          border: 1px solid rgba(40, 92, 255, 0.3);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 36px;
          position: relative;
          box-shadow: 0 0 60px rgba(40, 92, 255, 0.15);
        }
        .phone-mockup {
          width: 320px;
          height: 620px;
          background: #000;
          border-radius: 36px;
          border: 6px solid #1e293b;
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(40, 92, 255, 0.25);
          overflow: hidden;
          position: relative;
        }
        .phone-mockup.tilt-left {
          transform: translateY(16px) rotate(-5deg);
        }
        .phone-mockup.tilt-right {
          transform: translateY(16px) rotate(5deg);
        }
        .phone-mockup.center-hero {
          transform: translateY(-12px) scale(1.04);
          z-index: 2;
          border-color: #285CFF;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.95), 0 0 40px rgba(40, 92, 255, 0.4);
        }
        .phone-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 110px;
          height: 22px;
          background: #000;
          border-bottom-left-radius: 10px;
          border-bottom-right-radius: 10px;
          z-index: 10;
        }
        .phone-screen {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      </style>
    </head>
    <body>
      <div class="showcase-stage">
        <div class="phone-mockup tilt-left">
          <div class="phone-notch"></div>
          <img src="/images/netops_shot1.png" class="phone-screen" />
        </div>
        <div class="phone-mockup center-hero">
          <div class="phone-notch"></div>
          <img src="/images/netops_shot3.png" class="phone-screen" />
        </div>
        <div class="phone-mockup tilt-right">
          <div class="phone-notch"></div>
          <img src="/images/netops_shot2.png" class="phone-screen" />
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(9876, () => {
  console.log('Server running on 9876');
});
