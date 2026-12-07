import * as authService from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    console.error(error);
    const status = error.status || 500;
    const message =
      status >= 500
        ? "Error interno al procesar la autenticación"
        : error.message || "Error de autenticación";
    res.status(status).json({ error: message });
  }
};