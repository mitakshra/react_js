
import React, { Component } from 'react';

class Counter extends Component {

    state = {
        counters: [
            { id: 1, value: 0 },
            { id: 2, value: 0 },
            { id: 3, value: 0 },
            { id: 4, value: 0 },
            { id: 5, value: 0 }
        ]
    };

    styles = {
        fontSize: 20,
        fontWeight: 'bold'
    };

    // Increment a particular counter
    handleIncrement = (counter) => {
        const counters = [...this.state.counters];

        const index = counters.indexOf(counter);

        counters[index] = { ...counter };
        counters[index].value++;

        this.setState({ counters });
    };

    // Decrement a particular counter
    handleDecrement = (counter) => {
        const counters = [...this.state.counters];

        const index = counters.indexOf(counter);

        counters[index] = { ...counter };
        counters[index].value--;

        this.setState({ counters });
    };

    render() {
        return (
            <div>
                {this.state.counters.map(counter => (
                    <div
                        key={counter.id}
                        className="d-flex align-items-center mb-3"
                    >

                        <span
                            className="badge m-2 bg-primary"
                            style={this.styles}
                        >
                            {counter.value === 0
                                ? 'Zero'
                                : counter.value}
                        </span>

                        <button
                            className="btn btn-secondary btn-sm me-2"
                            onClick={() =>
                                this.handleIncrement(counter)
                            }
                        >
                            Increment
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                                this.handleDecrement(counter)
                            }
                        >
                            Decrement
                        </button>

                    </div>
                ))}
            </div>
        );
    }
}

export default Counter;

