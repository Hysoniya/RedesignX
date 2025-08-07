import React from "react";
import styled from "styled-components";

const Container = styled.footer`
    text-align: center;
    padding: 20px;
    background-color: #38883a;
    color: white;
    margin-top: 40px;
`;

function Footer() {
    return (
        <Container>
            <p>&copy; 2025 ClothCycle. Making fashion sustainable, one exchange at a time.</p>
        </Container>
    );
}

export default Footer;