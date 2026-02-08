const TestimonialCard = ({ data }) => {
return (
<div>
<h4>{data.name}</h4>
<p>{data.title}</p>
<p>"{data.message}"</p>
</div>
);
};

export default TestimonialCard;