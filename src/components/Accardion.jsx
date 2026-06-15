import * as React from 'react';
import { styled } from '@mui/material/styles';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  backgroundColor: '#141414', 
  borderRadius: '12px',       
  marginBottom: '16px',      
  border: '1px solid #1c1c1c', 
  '&:not(:last-child)': {
    borderBottom: '1px solid #1c1c1c',
  },
  '&::before': {
    display: 'none',        
  },
  overflow: 'hidden',
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary {...props} />
))(({ theme }) => ({
  flexDirection: 'row',       
  padding: theme.spacing(3),  
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
}));

// Styling the content area
const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  paddingBottom: theme.spacing(3),
  paddingTop: 0,          
  borderTop: '1px solid #1c1c1c', 
}));

const CustomIcon = ({ isExpanded }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        backgroundColor: '#1a1a1a',
        border: '1px solid #262626',
        color: '#8c8c8c',
        fontSize: isExpanded ? '20px' : '16px',
        fontWeight: '300',
        userSelect: 'none',
        lineHeight: 1,
      }}
    >
      {isExpanded ? '−' : '＋'}
    </div>
  );
};

export default function FAQAccordion() {
  const [expanded, setExpanded] = React.useState('panel1');

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const faqData = [
    {
      id: 'panel1',
      question: 'How long does it take to complete a web development project?',
      answer: "The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.",
    },
    {
      id: 'panel2',
      question: 'Can you handle large-scale mobile app development projects?',
      answer: 'Yes, our team is fully equipped with experienced engineers to architect, develop, and scale complex, enterprise-level mobile applications seamlessly.',
    },
    {
      id: 'panel3',
      question: 'Can you integrate third-party APIs into our mobile app?',
      answer: 'Absolutely. We regularly integrate diverse third-party APIs including payment gateways, social media networks, CRM systems, and custom backend systems.',
    },
    {
      id: 'panel4',
      question: 'How do you ensure cross-platform compatibility for mobile apps?',
      answer: 'We leverage modern cross-platform frameworks like React Native and Flutter, alongside rigorous automated and manual testing routines across multiple real devices.',
    },
    {
      id: 'panel5',
      question: 'What is your approach to user experience (UX) design?',
      answer: 'Our approach is entirely user-centric. We begin with user research, proceed to wireframing and prototyping, and validate designs through iterative testing cycles.',
    },
  ];

  return (
    <div style={{   }}>
      <div style={{ maxWidth: '800px' }}>
        {faqData.map((item) => {
          const isExpanded = expanded === item.id;
          return (
            <Accordion 
              key={item.id} 
              expanded={isExpanded} 
              onChange={handleChange(item.id)}
            >
              <AccordionSummary
                expandIcon={<CustomIcon isExpanded={isExpanded} />}
                aria-controls={`${item.id}-content`}
                id={`${item.id}-header`}
              >
                <Typography 
                  style={{ 
                    color: '#ffffff', 
                    fontSize: '1.1rem', 
                    fontWeight: 400,
                    fontFamily: 'sans-serif' 
                  }}
                >
                  {item.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography 
                  style={{ 
                    color: '#8c8c8c', 
                    lineHeight: '1.6', 
                    fontSize: '0.95rem',
                    fontFamily: 'sans-serif',
                    paddingTop: '16px'
                  }}
                >
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </div>
    </div>
  );
}