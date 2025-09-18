// Chú thích: Đánh dấu component này là một "Client Component" trong Next.js App Router.
// Điều này là bắt buộc vì chúng ta cần sử dụng các React hooks như `useRef` và `useEffect`
// để tương tác với các API của trình duyệt (như DOM element <canvas>).
'use client';

// Nhập các hook cần thiết từ React.
import { useEffect, useRef } from 'react';
// Nhập lớp 'Workspace' chính từ toolkit chúng ta đã xây dựng.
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
  // Tham chiếu này sẽ không thay đổi giữa các lần render lại component.
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Chú thích: Sử dụng `useRef` để lưu trữ thể hiện của lớp Workspace.
  // Điều này đảm bảo rằng Workspace chỉ được khởi tạo một lần và không bị mất đi
  // khi component render lại.
  const workspaceRef = useRef<Workspace | null>(null);

  // Chú thích: Sử dụng `useEffect` để thực hiện các side effect, trong trường hợp này là
  // khởi tạo và dọn dẹp Workspace.
  // Mảng phụ thuộc rỗng `[]` đảm bảo effect này chỉ chạy một lần sau khi component được mount.
  useEffect(() => {
    // Chỉ thực hiện nếu canvas đã được render và workspace chưa được khởi tạo.
    if (canvasRef.current && !workspaceRef.current) {
      // Tạo một thể hiện mới của Workspace, truyền vào phần tử canvas.
      const workspace = new Workspace(canvasRef.current);
      // Lưu thể hiện này vào ref để có thể truy cập sau này.
      workspaceRef.current = workspace;
      // Bắt đầu vòng lặp chính của ứng dụng.
      workspace.start();
    }

    // Chú thích: Trả về một hàm dọn dẹp (cleanup function).
    // Hàm này sẽ được gọi tự động khi component unmount (ví dụ: khi chuyển trang).
    return () => {
      // Nếu có một thể hiện workspace đang chạy,
      if (workspaceRef.current) {
        // thì gọi phương thức shutdown để dừng vòng lặp và dọn dẹp tài nguyên.
        workspaceRef.current.shutdown();
        // Xóa tham chiếu.
        workspaceRef.current = null;
      }
    };
  }, []); // Mảng phụ thuộc rỗng.

  // Chú thích: Render JSX.
  return (
    // Sử dụng thẻ main với style từ module CSS.
    <main className={styles.main}>
      {/*
        Chú thích: Render phần tử canvas.
        - `ref` được gắn với `canvasRef` để chúng ta có thể truy cập nó trong `useEffect`.
        - `width` và `height` được thiết lập.
        - `className` để áp dụng style.
      */}
      <canvas ref={canvasRef} width={1200} height={800} className={styles.canvas} />
    </main>
  );
}
