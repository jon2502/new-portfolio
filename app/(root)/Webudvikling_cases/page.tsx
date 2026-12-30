
import { FetchEducation } from '@/utils/supabase/connections/fetchEducation';
import Link from 'next/link';

const page = async() => {
  const data = await FetchEducation('Professionsbachelor i Webudvikling')
  
  return (
    <section className='container-col test mobiletest pb-7.5'>
      <h1>Webudviklings cases</h1>
      <p className='mb-[2.5%]'>Cases vist herunder blev alle lavet under min multimedie designer uddannelse på IBA</p>
      {data.EDUCATION_YEARS.map((semester)=>(
              <section key={semester.title} className='flex flex-row max-md:flex-col'>
                <div className='flex flex-wrap content-start flex-col p-2.5 w-[50%] max-md:w-[95%]'>
                    <h1>{semester.title}</h1>
                    <p className='w-[95%]'>{semester.description}</p>
                </div>
                <div className='p-2.5 w-[50%] flex flex-wrap content-start flex-col'>
                  <h5>Cases</h5>
                  <ul className='ulLink'>
                    {semester.PROJECTS.map((project)=>(
                      <li key={project.title} className='ml-10'>
                        <Link className='hover:liHover'
                          href={`/Multimediedesigner_cases/${project.slug}`}>
                          <span >{project.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
    </section>
  )
}

export default page