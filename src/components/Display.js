import PropTypes from "prop-types";
import React from "react";
import { View, Text, StyleSheet } from 'react-native'


import CompleteStatus from "./Complete"

class Display extends React.Component {
    static propTypes = {
        data: PropTypes.object.isRequired,
        onToggle: PropTypes.func.isRequired,
    };
   

    render() {
    const { data, onToggle } = this.props;
        return (
        <View>
            <CompleteStatus
            data={data}
            onToggle={onToggle}
            />
        </View>
        );
    }
}


export default Display;