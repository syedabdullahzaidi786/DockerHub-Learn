export interface LessonContent {
    id: string;
    title: string;
    sections: {
        title: string;
        content: string;
        type: 'text' | 'code' | 'alert' | 'steps';
        metadata?: any;
    }[];
}

export const dockerContent: Record<string, LessonContent> = {
    intro: {
        id: 'intro',
        title: 'What is Docker?',
        sections: [
            {
                title: 'Docker Overview',
                type: 'text',
                content: 'Docker is an open-source platform that automates the deployment, scaling, and management of applications using containerization.',
            },
            {
                title: 'Key Concepts',
                type: 'steps',
                content: '',
                metadata: {
                    steps: [
                        'Images: Read-only templates used to create containers.',
                        'Containers: Runnable instances of images.',
                        'Docker Hub: A registry to share and find container images.',
                    ],
                },
            },
        ],
    },
};
