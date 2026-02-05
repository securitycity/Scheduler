from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
import main


graphqlapp = GraphQLRouter(main)
app.include_router(graphqlapp, prefix="/graphql")

