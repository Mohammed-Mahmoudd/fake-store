import React from 'react';

export default function Footer() {
  return (
    <footer className="title-footer bg-dark text-light text-center p-3 mt-5">
      &copy; {new Date().getFullYear()} FakeStore Inc.
    </footer>
  );
}
