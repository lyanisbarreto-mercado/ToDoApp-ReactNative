import PropTypes from "prop-types";
import React from "react";
import { View, Text, FlatList, StyleSheet, TextInput, Button } from 'react-native';

import Data from "../Data";

class AddToList extends React.Component {
    state = {
    text: "",
    };

    static propTypes = {
        onAdd: PropTypes.func.isRequired,
    }

    handleAdd = () => {
        if (this.state.text.trim()) {
            this.props.onAdd(this.state.text);
            this.setState({text: "" });
        }
    }
    render() {
        return (
            <View>
                <TextInput style={styles.addNewTask}
                placeholder="Add Item"
                value={this.state.text}
                onChangeText={(text) => this.setState({ text })} />
                <View style={styles.addButton}>
                    <Button title="Add" onPress={this.handleAdd} />
                </View>
            </View>
                
        )
    }
}

const styles = StyleSheet.create({
  addNewTask: {
    backgroundColor: '#e0e0e0',
    marginBottom: 70,
    textAlign: 'center',
    borderRadius: 10,
    padding: 10,
  },

  addButton: {
    marginBottom: 50,
  }
});

export default AddToList;