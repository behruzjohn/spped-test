import styled from 'styled-components';

export const StyledPasswordWrapper = styled.input`
  color: ${(props) => {
    return (props.value?.toString().length || 0) < 8 ? 'red' : 'green';
  }};
`;
