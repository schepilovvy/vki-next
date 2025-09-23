import type StudentInterface from '@/types/StudentInterface';

export const getStudentApi = async (): Promise<StudentInterface[]> => {


  console.log('>>>', process.env.NEXT_PUBLIC_API);
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API}students`);
    console.log("response = >", response)
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}${response.statusText}`);
    }
    const students = await response.json() as StudentInterface[];
    console.log('>>>', students);
    return students;
  }
  catch (err) {
    console.log('>>> getStudentApi', err);
    return [] as StudentInterface[];
  }
};
