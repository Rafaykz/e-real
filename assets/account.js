const accountForm = document.querySelector("#account-form");
const mode = accountForm.dataset.mode;
const notice = document.querySelector("#account-status");

async function requestAccount(route, data) {
  if (location.protocol === "file:")
    throw new Error(
      "Open this shop through its Node.js server to use your account.",
    );
  const response = await fetch(
    "api/" + route,
    data === undefined
      ? { cache: "no-store" }
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
  );
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("The account server is unavailable.");
  const result = await response.json();
  if (!response.ok)
    throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}
accountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = accountForm.querySelector("button");
  button.disabled = true;
  notice.textContent = "";
  try {
    await requestAccount(mode, Object.fromEntries(new FormData(accountForm)));
    if (mode === "profile") notice.textContent = "Your profile has been saved.";
    else location.replace("profile.html");
  } catch (error) {
    notice.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
if (mode === "profile") {
  requestAccount("profile")
    .then((user) => {
      accountForm.elements.name.value = user.name;
      document.querySelector("#profile-email").textContent = user.email;
      accountForm.hidden = false;
      document.querySelector("#logout").hidden = false;
    })
    .catch((error) => {
      if (error.status === 401) location.replace("login.html");
      else notice.textContent = error.message;
    });
  document.querySelector("#logout").addEventListener("click", async () => {
    try {
      await requestAccount("logout", {});
      location.replace("login.html");
    } catch (error) {
      notice.textContent = error.message;
    }
  });
}
window.addEventListener("pageshow", (event) => {
  if (event.persisted && mode === "profile") location.reload();
});
