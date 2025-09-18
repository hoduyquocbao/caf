// Chú thích: Đánh dấu component này là một "Client Component".
'use client';

// Nhập các hook cần thiết từ React.
import { useEffect, useRef } from 'react';
// Nhập lớp 'Workspace' chính từ toolkit.
import { Workspace } from '../workspace';
// Nhập các style module cho component này.
import styles from './page.module.css';

/**
 * @name Home
 * @component
 * @description Component trang chủ, chịu trách nhiệm render canvas và khởi tạo Workspace.
 */
export default function Home() {
  // Chú thích: Sử dụng `useRef` để tạo một tham chiếu ổn định đến phần tử DOM <canvas>.
  // Tên biến được đổi thành 'canvas' để tuân thủ quy tắc đơn từ.
  const canvas = useRef<HTMLCanvasElement>(null);

  // Chú thích: Sử dụng `useRef` để lưu trữ thể hiện của lớp Workspace.
  // Tên biến được đổi thành 'workspace' để tuân thủ quy tắc đơn từ.
  const workspace = useRef<Workspace | null>(null);

  // Chú thích: Sử dụng `useEffect` để thực hiện side effect khởi tạo Workspace.
  useEffect(() => {
    // Chỉ thực hiện nếu canvas đã được render và workspace chưa được khởi tạo.
    if (canvas.current && !workspace.current) {
      // Tạo một thể hiện mới của Workspace, truyền vào phần tử canvas.
      const instance = new Workspace(canvas.current);
      // Lưu thể hiện này vào ref.
      workspace.current = instance;
      // Bắt đầu vòng lặp chính của ứng dụng.
      instance.start();
    }

    // Chú thích: Trả về một hàm dọn dẹp (cleanup function).
    return () => {
      // Nếu có một thể hiện workspace đang chạy,
      if (workspace.current) {
        // thì gọi phương thức shutdown để dừng vòng lặp.
        workspace.current.shutdown();
        // Xóa tham chiếu.
        workspace.current = null;
      }
    };
  }, []); // Mảng phụ thuộc rỗng.

  // Chú thích: Render JSX.
  return (
    <main className={styles.main}>
      {/*
        Chú thích: Render phần tử canvas.
        - `ref` được gắn với `canvas` ref.
      */}
      <canvas ref={canvas} width={1200} height={800} className={styles.canvas} />
    </main>
  );
}
