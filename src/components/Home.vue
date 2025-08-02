<template>
    <h1>Add Your's Lists Here</h1>
<div class="grid">
  <!-- Full-width Todo List Box -->
  <div class="todo-box">
    <h2>Todo List</h2>
    <input v-model="newTask" placeholder="Add a new task" class="form-control mb-2" />
    <button class="btn btn-primary me-2" @click="addTask">Add</button>
    <ul class="list-group my-3">
      <li v-for="(task, index) in tasks" :key="index" class="list-group-item d-flex justify-content-between align-items-center">
        <span v-if="editIndex !== index">{{ task }}</span>
        <input v-else v-model="editTask" class="form-control me-2" style="width: 60%" />
        <div>
          <button v-if="editIndex !== index" class="btn btn-warning btn-sm me-2" @click="startEdit(index, task)">Update</button>
          <button v-else class="btn btn-success btn-sm me-2" @click="saveEdit(index)">Save</button>
          <button class="btn btn-danger btn-sm" @click="deleteTask(index)">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</div>
</template>

<script>
export default {
  name: 'HomeComponent',
  data(){
    return {
      newTask: '',
      tasks: [],
      editIndex: null,
      editTask: ''
    }
  },
  methods : {
    addTask() {
      if(this.newTask.trim() == '') {
        alert("Enter a task")
      } 
      else {
        this.tasks.push(this.newTask);
        this.newTask = '';
      }
    },
    deleteTask(index) {
      this.tasks.splice(index, 1);
    },
    startEdit(index,task) {
      this.editIndex = index;
      this.editTask = task;
    },
    saveEdit(index){
      if(this.editTask == ''){
        alert("Enter a task")
      }
      else {
        this.tasks.splice(index, 1, this.editTask.trim());
        this.editIndex = null;
        this.editTask = '';
      }
    }
  }
}
</script>

<style scoped >
h1{
    margin-top: 50px;
    text-align: center;
    font-style: italic;
    text-decoration: wavy;
    text-shadow: 1px 1px 2px tomato;
}
.grid {
  margin: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.todo-box {
  width: 100%;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
</style>
