import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';

const schema = z.object({
    question: z.string().min(1, 'Question is required'),
    options: z.array(z.string().min(1, 'Option cannot be empty')).length(3, 'Exactly 3 options are required'),
    correctAnswer: z.coerce.number().min(0, 'Must be between 0 and 2').max(2, 'Must be between 0 and 2'),
    subject: z.string().min(1, 'Subject is required'),
});

const ManageQuestions = () => {
    const [subjects, setSubjects] = useState([]);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            question: '',
            options: ['', '', ''],
            correctAnswer: 0,
            subject: ''
        }
    });

    useEffect(() => {
        // Fetch unique subjects
        const fetchSubjects = async () => {
            try {
                const response = await axios.get('http://localhost:3000/questions');
                const allSubjects = response.data.map(q => q.subject);
                const uniqueSubjects = [...new Set(allSubjects)];
                setSubjects(uniqueSubjects);
            } catch (error) {
                console.error("Error fetching subjects:", error);
            }
        };
        fetchSubjects();
    }, []);

    const onSubmit = async (data) => {
        try {
            await axios.post('http://localhost:3000/questions', {
                question: data.question,
                options: data.options,
                correctAnswer: data.correctAnswer,
                subject: data.subject
            });
            alert('Question added successfully!');
            reset();
        } catch (error) {
            console.error('Error adding question:', error);
            alert('Failed to add question');
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', border: '1px solid #eaeaea', borderRadius: '8px', backgroundColor: '#fff' }}>
            <h2 style={{ textAlign: 'center', color: '#1a4e7e', marginBottom: '20px' }}>Add a new question</h2>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <label style={styles.label}>Question :</label>
                    <input {...register('question')} style={styles.input} />
                    {errors.question && <p style={styles.error}>{errors.question.message}</p>}
                </div>

                <div>
                    <label style={styles.label}>Options :</label>
                    <input {...register(`options.0`)} placeholder="Option 1" style={styles.optionInput} />
                    {errors.options?.[0] && <p style={styles.error}>{errors.options[0].message}</p>}

                    <input {...register(`options.1`)} placeholder="Option 2" style={styles.optionInput} />
                    {errors.options?.[1] && <p style={styles.error}>{errors.options[1].message}</p>}

                    <input {...register(`options.2`)} placeholder="Option 3" style={styles.optionInput} />
                    {errors.options?.[2] && <p style={styles.error}>{errors.options[2].message}</p>}
                    {errors.options?.message && <p style={styles.error}>{errors.options.message}</p>}
                </div>

                <div>
                    <label style={styles.label}>Correct Answer (index from 0 to 2) :</label>
                    <input type="number" {...register('correctAnswer')} style={{ ...styles.input, width: '100px' }} />
                    {errors.correctAnswer && <p style={styles.error}>{errors.correctAnswer.message}</p>}
                </div>

                <div>
                    <label style={styles.label}>Subject:</label>
                    <select {...register('subject')} style={styles.input}>
                        <option value="">--Select Subject--</option>
                        {subjects.map((sub, index) => (
                            <option key={index} value={sub}>{sub}</option>
                        ))}
                    </select>
                    {errors.subject && <p style={styles.error}>{errors.subject.message}</p>}
                </div>

                <button type="submit" style={styles.submitButton}>Add question</button>
            </form>
        </div>
    );
};

const styles = {
    label: { display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333', fontWeight: 'bold' },
    input: { padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%' },
    optionInput: { padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%', marginBottom: '10px' },
    error: { color: 'red', fontSize: '12px', marginTop: '2px' },
    submitButton: { padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }
};

export default ManageQuestions;
