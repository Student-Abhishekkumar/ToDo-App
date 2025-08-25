import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Checkbox } from "expo-checkbox";
import { useEffect, useState } from 'react';
import { FlatList, Image, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ToDoType = {
  id: number;
  title: string;
  isDone: boolean;
}

export default function Index() {
  const todoData = [
    { id: 1, title: "Todo 1", isDone: false },
    { id: 2, title: "Todo 2", isDone: false },
    { id: 3, title: "Todo 3", isDone: false },
    { id: 4, title: "Todo 4", isDone: false },
    { id: 5, title: "Todo 5", isDone: false },
    { id: 6, title: "Todo 6", isDone: true },
  ]

  const [todos, setTodos] = useState<ToDoType[]>([]);
  const [todotext, setTodoText] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [oldtodos, setOldTodos] = useState<ToDoType[]>([]);

  useEffect(() => {
    const getTodos = async () => {
      try {
        const todos = await AsyncStorage.getItem('my-todo');
        if (todos != null) {
          setTodos(JSON.parse(todos))
          setOldTodos(JSON.parse(todos))
        }
      } catch (error) {
        console.error();
      }
    };
    getTodos();
  }, []);

  const addTodo = async () => {
    try {
      const newTodo = {
        id: Math.random(),
        title: todotext,
        isDone: false
      };
      todos.push(newTodo);
      setTodos(todos);
      setOldTodos(todos);
      await AsyncStorage.setItem('my-todo', JSON.stringify(todos));
      setTodoText("");
      Keyboard.dismiss();
    } catch (error) {
      console.error();
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      const newTodos = todos.filter((todo) => todo.id !== id);
      await AsyncStorage.setItem('my-todo', JSON.stringify(newTodos));
      setTodos(newTodos);
      setOldTodos(newTodos);
    } catch (error) {
      console.error();
    }
  };

  const handleDone = async (id: number) => {
    try {
      const newTodos = todos.map((todo) => {
        if (todo.id === id) {
          todo.isDone = !todo.isDone;
        } 
        return todo;
      });
      await AsyncStorage.setItem('my-todo', JSON.stringify(newTodos));
      setTodos(newTodos);
      setOldTodos(newTodos);
    } catch (error) {
      console.error();
    }
  };

  const onsearch = (query: string) => {
    if (query == '') {
      setTodos(oldtodos);
    } else {
      const filteredtodos = todos.filter((todo) => 
        todo.title.toLowerCase().includes(query.toLowerCase())
      );
      setTodos(filteredtodos);
    } 
  };

  useEffect(() => {
    onsearch(searchQuery);
  }, [searchQuery]);

  // Local Image import
  const MyLocalImg = require('../assets/images/AB_PHOTO.jpg');

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => { alert('clicked!') }}>
          <Ionicons name="menu" size={24} color={'#333'} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { alert('Avatar Clicked') }}>
          <Image
            source={MyLocalImg}
            style={{ width: 40, height: 40, borderRadius: 20 }}
          />
        </TouchableOpacity>
      </View>

      {/* Nav Searchbar components. */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={24} color={'#333'} />
        <TextInput
          placeholder="Search"
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
          style={styles.searchInput}
          clearButtonMode="always" />
      </View>

      <FlatList
        data={[...todos].reverse()}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ToDoItem 
            todo={item} 
            deleteTodo={deleteTodo} 
            handleTodo={handleDone}
          />
        )} 
      />

      {/* Add todo button at the bottom of the screen. */}
      <KeyboardAvoidingView
        style={styles.footer}
        behavior='padding'
        keyboardVerticalOffset={10}
      >
        <TextInput
          placeholder='Add New ToDo...'
          value={todotext}
          onChangeText={(text) => setTodoText(text)}
          style={styles.newTodoInput}
          autoCorrect={false}
        />
        <TouchableOpacity style={styles.addButton} onPress={() => addTodo()}>
          <Ionicons name='add' size={34} color={'#fff'} />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const ToDoItem = ({ todo, deleteTodo, handleTodo }: { 
  todo: ToDoType; 
  deleteTodo: (id: number) => void; 
  handleTodo: (id: number) => void; 
}) => (
  <View style={styles.todoContainer}>
    <View style={styles.todoInfoContainer}>
      <Checkbox
        value={todo.isDone}
        onValueChange={() => handleTodo(todo.id)}
        color={todo.isDone ? "#4630EB" : undefined}
      />
      <Text style={[styles.todotext, todo.isDone && { textDecorationLine: 'line-through' }]} >{todo.title}</Text>
    </View>

    {/* Delete Button */}
    <TouchableOpacity onPress={() => {
      deleteTodo(todo.id);
      alert('Deleted ' + todo.id)
    }}>
      <Ionicons name="trash" size={24} color={'red'} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchBar: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 16 : 8,
    borderRadius: 10,
    gap: 10,
    marginBottom: 20
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333'
  },
  todoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },
  todoInfoContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  todotext: {
    fontSize: 16,
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newTodoInput: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    backgroundColor: '#4630EB',
    padding: 8,
    borderRadius: 10,
    marginLeft: 20,
  }
});
