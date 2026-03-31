import PropTypes from "prop-types";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { CheckBox } from '@rneui/themed';


class CompleteStatus extends React.Component {
    static propTypes = {
        onToggle: PropTypes.func.isRequired,
        data: PropTypes.object.isRequired,
    };
    handlePress = () => {
    this.props.onToggle(this.props.data.key);
    // optional: go back or do nothing for now
    };



    render() {
        
        const { data } = this.props;
        return (
            <TouchableOpacity onPress={this.handlePress}>
                <View>
                    <CheckBox
                    title={data.description}
                    checked={data.completed}
                    onPress={() => this.props.onToggle(data.key)}
                    textStyle={{
                    textDecorationLine: data.completed ? "line-through" : "none"
                    }}
                />
                </View>
            </TouchableOpacity>
        )
    }
}

export default CompleteStatus;