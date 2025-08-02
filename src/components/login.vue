<template>
  <form @submit.prevent="login">
    <div class="mb-3">
      <label for="exampleInputEmail1" class="form-label">Email address</label>
      <input
        type="email"
        class="form-control"
        id="exampleInputEmail1"
        v-model="user_email"
        placeholder="example@gmail.com"
        aria-describedby="emailHelp"
      />
      <div id="emailHelp" class="form-text">
        We'll never share your email with anyone else.
      </div>
    </div>

    <div class="mb-3">
      <label for="exampleInputPassword1" class="form-label">Password</label>
      <input
        type="password"
        class="form-control"
        id="exampleInputPassword1"
        v-model="password"
      />
    </div>

    <div class="mb-3 form-check">
      <input type="checkbox" class="form-check-input" id="exampleCheck1" />
      <label class="form-check-label" for="exampleCheck1">Remember me</label>
    </div>

    <button type="submit" class="btn btn-primary">Login</button>
  </form>
</template>


<script>
export default{
    name :'LoginComponent',
    data(){
        return {
            password: '',
            user_email: '',
            is_loggedIn: false,
        }
    },
    methods: {
  login() {
    if (this.user_email.trim() === '' || this.password.trim() === '') {
      alert("Please enter both email and password.");
    } else {
      alert("Login successful!");
      this.$emit("login-success");
      this.is_loggedIn = true;

      this.user_email = '';
      this.password = '';
    }
  }
}

}
</script>
<style scoped>
form {
  max-width: 400px;
  margin: 40px auto;
  padding: 25px 30px;
  border-radius: 10px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.form-label {
  font-weight: 600;
  font-size: 0.95rem;
}

.form-control {
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 0.9rem;
  border: 1px solid #ced4da;
  transition: border-color 0.2s;
}

.form-control:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}

.btn-primary {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 0.3s ease-in-out;
}

.btn-primary:hover {
  background-color: #0b5ed7;
}

.form-check-label {
  font-size: 0.9rem;
  color: #333;
}
</style>
