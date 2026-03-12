import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={styles.nav}>
            <NavLink
                to="/home"
                style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
            >
                Home
            </NavLink>
            <span style={styles.separator}>|</span>
            <NavLink
                to="/quizz/add"
                style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
            >
                Manage questions
            </NavLink>
            <span style={styles.separator}>|</span>
            <NavLink
                to="/quizz"
                style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
            >
                Take a quiz
            </NavLink>
        </nav>
    );
};

const styles = {
    nav: {
        padding: '1rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '5px',
        backgroundColor: '#f8f9fa',
        marginBottom: '2rem'
    },
    link: {
        textDecoration: 'none',
        color: '#007bff',
        fontWeight: 'bold',
        fontSize: '18px'
    },
    activeLink: {
        textDecoration: 'underline'
    },
    separator: {
        color: '#6c757d',
        margin: '0 5px'
    }
};

export default Navbar;
