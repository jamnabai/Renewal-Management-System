import Navbar from "./Navbar";

export default function PrivateLayout({ children }) {
  return (
    <>
      <Navbar />
      <div>{children}</div>
    </>
  );
}
