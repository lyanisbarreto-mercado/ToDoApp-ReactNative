import React from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import Data from "./src/Data";

import Display from "./src/components/Display";
import AddToList from "./src/components/AddToList";


class App extends React.Component {
  state = {
    data: [],
  };
  
  async componentDidMount() {
        const data = await Data.fetchInitialDeals();
        this.setState({ data });
        };
      

  toggleItem = (key) => {
    this.setState(prevState => ({
      data: prevState.data.map(item => item.key === key
        ? { ...item, completed: !item.completed }
        : item
      )
    }));
  };

  addItem = (text) => {
    this.setState(prevState => ({
      data: [
        ...prevState.data,
        {
          key: Date.now(),
          description: text,
          completed: false,
        }
      ]
    }));
  };

  renderItem = ({ item }) => (
    <Display
    data={item}
    onToggle={this.toggleItem}
    />
  );

  render() {
    return (
    <View style={styles.container}>
      

      <FlatList style={styles.list}
        data={this.state.data} 
        renderItem={this.renderItem}
        keyExtractor={(item) => item.key.toString()}>
      </FlatList>

      <AddToList  onAdd={this.addItem} />
  </View>)
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 100,
  },
  list: {
    padding: 10,
    
  },

  add: {
    backgroundColor: '#c29292',
    marginBottom: 10,
  }
});

export default App;