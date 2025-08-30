function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1">&copy; {new Date().getFullYear()} SecondHand Marketplace</p>
        <small className="text-muted">
          Connecting buyers and sellers of second-hand products.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
