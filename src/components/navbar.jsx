const Navbar = ({ setView }) => {
  const total = 25000;
  const token = false;

  const formatPrice = (num) => num.toLocaleString("es-CL");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <a className="navbar-brand" href="#" onClick={() => setView("home")}>
        🍕 MammaMia
      </a>
      <div className="ms-auto d-flex gap-2">
        <button className="btn btn-outline-light" onClick={() => setView("home")}>
          🏠 Home
        </button>

        {token ? (
          <>
            <button className="btn btn-outline-light">👤 Profile</button>
            <button className="btn btn-outline-light">🚪 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light" onClick={() => setView("login")}>
              🔑 Login
            </button>
            <button className="btn btn-outline-light" onClick={() => setView("register")}>
              📝 Register
            </button>
          </>
        )}

        <button className="btn btn-success">
          🛒 Total: ${formatPrice(total)}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
