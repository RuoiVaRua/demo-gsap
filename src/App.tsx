import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap'; // Import thư viện GSAP
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null); // Ref cho animation gsap.to
  const fromRef = useRef<HTMLDivElement>(null); // Ref cho animation gsap.from
  const timelineRef = useRef<HTMLDivElement>(null); // Ref cho animation gsap.timeline
  const fromToRef = useRef<HTMLDivElement>(null); // Ref cho animation gsap.fromTo
  const staggerRefs = useRef<HTMLDivElement[]>([]); // Refs cho animation stagger

  useEffect(() => {
    // Animation gsap.to: Bắt đầu từ trạng thái hiện tại và animate đến trạng thái được định nghĩa
    if (boxRef.current) {
      gsap.to(boxRef.current, {
        x: 200, // Di chuyển phần tử 200px theo trục X
        rotation: 360, // Xoay phần tử 360 độ
        duration: 2, // Thời lượng animation là 2 giây
        repeat: -1, // Lặp lại animation vô hạn
        yoyo: true, // Animation sẽ chạy ngược lại sau mỗi lần lặp
        ease: 'power1.inOut', // Sử dụng hàm easing 'power1.inOut'
      });
    }

    // Animation gsap.from: Bắt đầu từ trạng thái được định nghĩa và animate đến trạng thái hiện tại
    if (fromRef.current) {
      gsap.from(fromRef.current, {
        x: -200, // Bắt đầu từ vị trí -200px theo trục X
        opacity: 0, // Bắt đầu với độ mờ 0
        duration: 1.5, // Thời lượng animation là 1.5 giây
        delay: 0.5, // Chờ 0.5 giây trước khi bắt đầu
        ease: 'back.out(1.7)', // Sử dụng hàm easing 'back.out'
      });
    }

    // Animation gsap.timeline: Chuỗi các animation chạy tuần tự hoặc song song
    if (timelineRef.current) {
      const tl = gsap.timeline({ repeat: -1, yoyo: true }); // Tạo timeline, lặp vô hạn và chạy ngược lại
      tl.to(timelineRef.current, {
        y: 50, // Di chuyển 50px theo trục Y
        duration: 1, // Thời lượng 1 giây
        ease: 'power2.inOut',
      })
      .to(timelineRef.current, {
        x: 100, // Di chuyển 100px theo trục X
        duration: 1, // Thời lượng 1 giây
        ease: 'power2.inOut',
      })
      .to(timelineRef.current, {
        rotation: 180, // Xoay 180 độ
        duration: 0.5, // Thời lượng 0.5 giây
        ease: 'power2.inOut',
      });
    }

    // Animation gsap.set: Đặt ngay lập tức các thuộc tính CSS mà không có animation
    if (document.getElementById('set-box')) {
      gsap.set('#set-box', {
        backgroundColor: 'blue', // Đặt màu nền thành xanh lam
        borderRadius: '50%', // Đặt bo tròn 50% (tạo hình tròn)
        scale: 0.8, // Thu nhỏ kích thước 80%
      });
    }

    // Animation gsap.fromTo: Animate từ trạng thái A đến trạng thái B
    if (fromToRef.current) {
      gsap.fromTo(
        fromToRef.current,
        { x: -100, opacity: 0 }, // Trạng thái bắt đầu
        { x: 0, opacity: 1, duration: 1.5, delay: 1, ease: 'power2.out', repeat: -1, yoyo: true } // Trạng thái kết thúc
      );
    }

    // Animation stagger: Animate nhiều phần tử với độ trễ giữa mỗi phần tử
    if (staggerRefs.current.length > 0) {
      gsap.from(staggerRefs.current, {
        y: -50, // Bắt đầu từ vị trí -50px theo trục Y
        opacity: 0, // Bắt đầu với độ mờ 0
        duration: 0.8, // Thời lượng animation là 0.8 giây
        stagger: 0.2, // Độ trễ 0.2 giây giữa mỗi phần tử
        ease: 'back.out(1.7)', // Sử dụng hàm easing 'back.out'
        delay: 2, // Chờ 2 giây trước khi bắt đầu animation stagger
        repeat: -1, // Lặp lại animation vô hạn
        yoyo: true, // Animation sẽ chạy ngược lại sau mỗi lần lặp
      });
    }

  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      {/* Demo gsap.to */}
      <div ref={boxRef} style={{ width: 100, height: 100, background: 'red', marginTop: 20 }}></div>
      {/* Demo gsap.from */}
      <div ref={fromRef} style={{ width: 100, height: 100, background: 'green', marginTop: 20, opacity: 1 }}></div>
      {/* Demo gsap.timeline */}
      <div ref={timelineRef} style={{ width: 100, height: 100, background: 'purple', marginTop: 20 }}></div>
      {/* Demo gsap.set */}
      <div id="set-box" style={{ width: 100, height: 100, background: 'orange', marginTop: 20 }}></div>
      {/* Demo gsap.fromTo */}
      <div ref={fromToRef} style={{ width: 100, height: 100, background: 'cyan', marginTop: 20 }}></div>
      {/* Demo Stagger */}
      <div style={{ display: 'flex', gap: '10px', marginTop: 20 }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) staggerRefs.current[i] = el;
            }}
            style={{ width: 50, height: 50, background: 'magenta' }}
          ></div>
        ))}
      </div>
    </>
  );
}

export default App;
