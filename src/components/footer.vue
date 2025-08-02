<template class="navbar navbar-expand-lg navbar-dark bg-dark">
<div class="foot" >
    <p>© 2023 My Todo List</p>
    <p>Developed by Ayna Naseer 💖</p>
</div>
</template>

<script>
export default {
  name: 'FooterComponent',
}

</script>
<style>
.foot {
    background-color: #212529;
    color: #fff;
    padding: 20px;
    text-align: center;
    position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  z-index: 100;
}
</style>