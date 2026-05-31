import {
  registerUser,
  loginUser,
  logoutUser,
} from "../../services/api/authService";

export const register = (email, password) => async (dispatch) => {
  try {
    const result = await registerUser(email, password);

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: result.user,
    });
  } catch (error) {
    alert(error.message);
  }
};

export const login = (email, password) => async (dispatch) => {
  try {
    console.log("LOGIN EMAIL:", email);

    const result = await loginUser(email, password);

    console.log("LOGIN SUCCESS:", result.user);

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: result.user,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    alert(error.message);
  }
};
export const logout = () => async (dispatch) => {
  await logoutUser();

  dispatch({
    type: "LOGOUT",
  });
};
