const form = document.getElementById("loginForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value;

  console.log("DATOS LOGIN");
  console.log("Usuario:", usuario);
  console.log("Contraseña:", password);

  msg.textContent = "Validando...";

  try {
    const resp = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, password })
    });

    const data = await resp.json();

    if (data.ok) {
      msg.textContent = "✅ Login correcto";
      alert("Login correcto");
    } else {
      msg.textContent = "❌ Usuario o contraseña incorrectos";
      alert("Login incorrecto");
    }
  } catch (err) {
    console.error(err);
    msg.textContent = "⚠️ Error de servidor o red";
    alert("Error servidor");
  }
});
